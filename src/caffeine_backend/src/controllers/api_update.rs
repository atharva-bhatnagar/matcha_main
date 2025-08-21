use candid::{encode_one, CandidType, Nat, Principal};
use ic_cdk::{api::{self, call::{call, CallResult, RejectionCode}, canister_self, management_canister::main::{CanisterInstallMode, WasmModule}}, management_canister::{http_request, HttpHeader, HttpMethod, HttpRequestArgs, TransformContext, TransformFunc}, query};
use icrc_ledger_types::{icrc1::{account::Account, transfer::{NumTokens, TransferArg, TransferError}}, icrc2::{allowance::{Allowance, AllowanceArgs}, transfer_from::TransferFromArgs}};
use serde::{Deserialize, Serialize};
use serde_json::{json,Value};
use crate::{ constant::{CKBTC_LEDGER_ID, CKUSDC_LEDGER_ID, ICP_LEDGER_ID, PRICE_CHECK_API, SOLANA_API}, ImageIdWrapper, ProfileImageData, ReturnResult, IMAGE_MAP};
use sha2::{Sha256, Digest};

#[derive(candid::CandidType, serde::Deserialize, Debug)]
pub enum TransferFromError {
    BadFee { expected_fee: Nat },
    BadBurn { min_burn_amount: Nat },
    InsufficientFunds { balance: Nat },
    TooOld,
    CreatedInFuture { ledger_time: u64 },
    Duplicate { duplicate_of: Nat },
    TemporarilyUnavailable,
    GenericError { error_code: Nat, message: String },
}

pub type TransferFromResult = Result<Nat, TransferFromError>;

#[derive(Clone, Debug, Serialize, Deserialize,CandidType)]
pub enum PaymentType {
    ICP,
    CkBTC,
    CkUSDC,
    Solana { tx_id: String },
}

#[derive(CandidType, Deserialize, Serialize)]
pub struct UpgradeResponse {
    success: bool,
    message: String,
}

#[derive(Deserialize)]
pub struct PriceResponse {
    #[serde(rename = "internet-computer")]
    pub icp: Option<TokenPrice>,
    pub bitcoin: Option<TokenPrice>,
    #[serde(rename = "usd-coin")]
    pub usdc: Option<TokenPrice>,
    pub solana:Option<TokenPrice>
}

#[derive(Deserialize)]
pub struct TokenPrice {
    pub usd: f64,
}


// pub async fn transfer_amount(amount:u64,user:Principal,space_id:String)->Result<Nat,String>{
//     // let space_slice=space_id.as_bytes().to_vec();
//     // let space_blob=space_slice.try_into().map_err(|_| "Invalid space_id vector length".to_string())?;
//     let space_blob: [u8; 32] = Sha256::digest(space_id.as_bytes()).into();
//     let tokens=NumTokens::from(amount);
//     let transfer_args=TransferArg{
//         to:Account{
//             owner:user,
//             subaccount:None
//         },
//         from_subaccount:None,
//         fee:None,
//         created_at_time:None,
//         memo:None,
//         amount:tokens.clone()
//     };
//     let ledger_canister_id = Principal::from_text(ICP_LEDGER_ID)
//         .map_err(|_| "Invalid ledger canister ID".to_string())?;
//     let (result,): (Result<Nat, TransferError>,) = ic_cdk::call(
//         ledger_canister_id,
//         "icrc1_transfer",
//         (transfer_args,),
//     )
//     .await
//     .map_err(|e| format!("Transfer failed: {:?}", e))?;
//     Ok(tokens)
// }


pub async fn handle_icrc2_payment(
    payer: Principal,
    to:Principal,       
    ledger_id_txt: &str,    
    amount_smallest: u128,  
) -> Result<String, String> {
    let ledger_id = Principal::from_text(ledger_id_txt)
        .map_err(|_| "Invalid ledger canister id".to_string())?;

    let args = AllowanceArgs {
        account: Account { owner: payer, subaccount: None },
        spender: Account { owner: ic_cdk::api::id(), subaccount: None },
    };

    let (allowance,): (Allowance,) = ic_cdk::api::call::call(ledger_id, "icrc2_allowance", (args,))
        .await
        .map_err(|e| format!("icrc2_allowance call failed: {:?}", e))?;

    if allowance.allowance < amount_smallest {
        return Err(format!(
            "Insufficient allowance: need {}, have {}",
            amount_smallest, allowance.allowance
        ));
    }

    let transfer_args = TransferFromArgs {
        from: Account { owner: payer, subaccount: None },
        to: Account { owner: to, subaccount: None },
        amount: Nat::from(amount_smallest),
        fee: None,
        memo: None,
        created_at_time: None,
        spender_subaccount: None,
    };

    let (txres,): (TransferFromResult,) =
        ic_cdk::api::call::call(ledger_id, "icrc2_transfer_from", (transfer_args,))
            .await
            .map_err(|e| format!("icrc2_transfer_from call failed: {:?}", e))?;

    match txres {
        Ok(block_idx) => Ok(format!("Transfer successful at block {}", block_idx)),
        Err(e) => Err(format!("Transfer failed: {:?}", e)),
    }
}

pub async fn fetch_prices_coingecko() -> Result<PriceResponse, String> {
    let request_headers = vec![
        HttpHeader { name: "Accept".to_string(), value: "application/json".to_string() },
        HttpHeader { name: "User-Agent".to_string(), value: "caffeine_backend".to_string() },
    ];

    let request = HttpRequestArgs {
        url: PRICE_CHECK_API.to_string(),
        method: HttpMethod::GET,
        headers: request_headers,
        body: None,
        max_response_bytes: Some(4_096),
        transform: Some(TransformContext {
            function: ic_cdk::management_canister::TransformFunc::new(canister_self(), "transform_json_passthrough".to_string()),
            context: vec![],
        }),
    };

    match http_request(&request).await {
        Ok(resp) => {
            if resp.status != Nat::from(200u32) {
                return Err(format!("Coingecko returned non-200 status: {}", resp.status));
            }
            let body_str = String::from_utf8(resp.body)
                .map_err(|_| "Coingecko body not valid UTF-8".to_string())?;
            let parsed: PriceResponse = serde_json::from_str(&body_str)
                .map_err(|e| format!("Failed to parse Coingecko JSON: {}", e))?;
            Ok(parsed)
        }
        Err(e) => Err(e.to_string()),
    }
}

pub fn usd_to_token_units(usd_required: f64, token_usd_price: f64, decimals: u32) -> u128 {
    let tokens = usd_required / token_usd_price;
    let factor = 10f64.powi(decimals as i32);
    (tokens * factor).round() as u128
}

#[query]
fn transform_json_passthrough(raw: ic_cdk::api::management_canister::http_request::TransformArgs)
    -> ic_cdk::api::management_canister::http_request::HttpResponse
{
    ic_cdk::api::management_canister::http_request::HttpResponse {
        status: raw.response.status,
        headers: raw.response.headers,
        body: raw.response.body,
    }
}

pub async fn verify_solana_transaction(
    tx_id: String,
    expected_receiver: String,
    expected_amount_lamports: u64,
) -> Result<String, String> {
    // JSON-RPC payload
    let payload = json!({
        "jsonrpc": "2.0",
        "id": 1,
        "method": "getTransaction",
        "params": [
            tx_id,
            {
                "encoding": "jsonParsed",
                "commitment":"confirmed",
                "maxSupportedTransactionVersion": 0
            }
        ]
    });

    let request = HttpRequestArgs {
        url: SOLANA_API.to_string(),
        method: HttpMethod::POST,
        headers: vec![HttpHeader {
            name: "Content-Type".into(),
            value: "application/json".into(),
        }],
        body: Some(serde_json::to_vec(&payload).unwrap()),
        max_response_bytes: Some(200_000), 
        transform: Some(TransformContext {
            function: TransformFunc::new(canister_self(), "transform_json_passthrough".to_string()),
            context: vec![],
        }),
    };

    let resp = http_request(&request).await
        .map_err(|e| format!("Solana RPC outcall failed: {}", e))?;

    if resp.status != Nat::from(200u32) {
        return Err(format!("Solana RPC non-200: {}", resp.status));
    }

    let body_str = String::from_utf8(resp.body)
        .map_err(|_| "Solana RPC body not UTF-8".to_string())?;
    let v:Value = serde_json::from_str(&body_str)
        .map_err(|e| format!("Solana RPC JSON parse error: {}", e))?;

    let result = v.get("result").ok_or("No result in Solana response")?;
    if result.is_null() {
        return Err("Transaction not found (null result)".into());
    }
    let meta = result.get("meta").ok_or("Missing meta")?;
    if !meta.get("err").unwrap_or(&Value::Null).is_null() {
        return Err("Transaction failed on-chain (meta.err != null)".into());
    }

    let msg = result.get("transaction")
        .and_then(|t| t.get("message"))
        .ok_or("Missing transaction.message")?;

    let account_keys = msg.get("accountKeys").ok_or("Missing accountKeys")?;

    let mut recv_idx: Option<usize> = None;
    if let Some(arr) = account_keys.as_array() {
        for (i, entry) in arr.iter().enumerate() {
            let pk_opt = if entry.is_string() {
                entry.as_str().map(|s| s.to_string())
            } else {
                entry.get("pubkey").and_then(|p| p.as_str()).map(|s| s.to_string())
            };
            if let Some(pk) = pk_opt {
                if pk == expected_receiver {
                    recv_idx = Some(i);
                    break;
                }
            }
        }
    }
    let recv_idx = recv_idx.ok_or("Expected receiver not found in accountKeys")?;

    let pre = meta.get("preBalances")
        .and_then(|b| b.get(recv_idx))
        .and_then(|x| x.as_u64())
        .ok_or("Missing preBalances for receiver")?;

    let post = meta.get("postBalances")
        .and_then(|b| b.get(recv_idx))
        .and_then(|x| x.as_u64())
        .ok_or("Missing postBalances for receiver")?;

    let received = post.saturating_sub(pre);
    let tolerance: u64 = 1000;
    if (received as i64 - expected_amount_lamports as i64).abs() < tolerance as i64 {
        return Err(format!(
            "Amount mismatch: expected {} lamports, receiver got {} lamports",
            expected_amount_lamports, received
        ));
    }

    Ok(format!(
        "Verified: receiver {} received {} lamports on devnet",
        expected_receiver, received
    ))
}
use candid::{Nat, Principal};
use ic_cdk::{api::msg_caller, management_canister::raw_rand, query, update};
// use getrandom::getrandom;
use crate::{constant::{API_KEY, CKBTC_DECIMALS, CKBTC_LEDGER_ID, CKUSDC_DECIMALS, CKUSDC_LEDGER_ID, FREE_SUBSCRIPTION, ICP_DECIMALS, ICP_LEDGER_ID, MAIL_PROVIDER_URL, OTP_MAIL_PROVIDER_URL, PHANTOM_WALLET, PRO_PRICE_FOR_COMPANY_IN_USD, RECEIVER_WALLET}, controllers::{fetch_prices_coingecko, handle_icrc2_payment, usd_to_token_units, verify_solana_transaction, PaymentType}, state::{Company, Otp, COMPANY_MAP, OTP_MAP}};
use ic_cdk::{
    api::canister_self,
    management_canister::{
        http_request, HttpHeader, HttpMethod, HttpRequestArgs,
        TransformContext, TransformFunc,
    },
};
use serde_json::json;

#[update]
pub async fn register_company(name:String,email:String,website:String)->Result<Company,String>{
    let company_exists: bool = COMPANY_MAP.with(|map| map.borrow().contains_key(&msg_caller()));

    if company_exists {
        return Err("company already exists".to_string());
    }

    let otp=format!("{}",generate_otp().await);

    let new_comp:Company=Company { 
        comp_id: msg_caller(), 
        name: name, 
        email: email, 
        website: website, 
        phone: None, 
        location: None, 
        city: None, 
        size: None, 
        expected_size: None, 
        category: None, 
        tagline: None, 
        tags: None, 
        description: None, 
        linked_in: None, 
        img: None, 
        is_hiring: false,
        have_remote_jobs: false ,
        subs:None,
        job_count:0,
        email_verified:false
    };

    //send otp email
    let send_otp_result=send_otp_company(
        format!("{}",new_comp.name.clone()),
        new_comp.email.clone(), 
        "company".to_string(), 
        otp.to_string()
    ).await;

    match send_otp_result{
        _Ok=>{},
        Err(e)=>{
            return Err(e);
        }
    }

    OTP_MAP.with(|map| map.borrow_mut().insert(format!("c_{}",msg_caller().to_text()),Otp{
        otp:otp.to_string(),
        user_id:format!("c_{}",msg_caller().to_text())
    }));

    

    COMPANY_MAP.with(|map| map.borrow_mut().insert(msg_caller(),new_comp.clone()));
    return Ok(new_comp);
}

#[update]
pub fn verify_company_email(user_otp:String)->Result<Company,String>{
    let company = COMPANY_MAP.with(|map| map.borrow().get(&msg_caller()));
    let mut company_val:Company;

    match company{
        Some(val)=>company_val=val,
        None=>return Err("No company exists ".to_string())
    }
    let otp_id=format!("c_{}",msg_caller().to_text());

    let otp = OTP_MAP.with(|map| map.borrow().get(&otp_id));
    let mut otp_val:Otp;

    match otp{
        Some(val)=>otp_val=val,
        None=>return Err("No otp entry exists ".to_string())
    }

    if user_otp!=otp_val.otp{
        return Err("Invalid otp".to_string());
    }

    company_val.email_verified=true;
    COMPANY_MAP.with(|map| map.borrow_mut().insert(msg_caller(),company_val.clone()));


    OTP_MAP.with(|map| map.borrow_mut().remove(&otp_id));
    return Ok(company_val);
    
}

#[update]
pub async fn update_company_sub(subs:String,pay_type:PaymentType)->Result<Company,String>{

    let prices = fetch_prices_coingecko().await?;

    if subs!=FREE_SUBSCRIPTION.to_string(){
        match pay_type {
            PaymentType::ICP=>{
                let smallest_amount=usd_to_token_units(
                    PRO_PRICE_FOR_COMPANY_IN_USD as f64, 
                    prices.icp.ok_or("icp price not found".to_string())?.usd, 
                    ICP_DECIMALS 
                );

                handle_icrc2_payment(
                msg_caller(),
                Principal::from_text(RECEIVER_WALLET).unwrap(), 
                ICP_LEDGER_ID,
                smallest_amount
                ).await.map_err(|e| format!("Payment failed: {}", e))?;
            },
            PaymentType::CkBTC=>{
                let smallest_amount=usd_to_token_units(
                    PRO_PRICE_FOR_COMPANY_IN_USD as f64, 
                    prices.bitcoin.ok_or("CKBTC price not found".to_string())?.usd, 
                    CKBTC_DECIMALS 
                );

                handle_icrc2_payment(
                msg_caller(),
                Principal::from_text(RECEIVER_WALLET).unwrap(), 
                CKBTC_LEDGER_ID,
                smallest_amount
                ).await.map_err(|e| format!("Payment failed: {}", e))?;
            },
            PaymentType::CkUSDC=>{
                let smallest_amount=usd_to_token_units(
                    PRO_PRICE_FOR_COMPANY_IN_USD as f64, 
                    prices.usdc.ok_or("ckusdc price not found".to_string())?.usd, 
                    CKUSDC_DECIMALS 
                );

                handle_icrc2_payment(
                msg_caller(),
                Principal::from_text(RECEIVER_WALLET).unwrap(), 
                CKUSDC_LEDGER_ID,
                smallest_amount
                ).await.map_err(|e| format!("Payment failed: {}", e))?;
            },
            PaymentType::Solana { tx_id}=>{
                let expected_amount_lamports = usd_to_token_units(
                    PRO_PRICE_FOR_COMPANY_IN_USD as f64,
                    prices.solana.ok_or("solana price not found".to_string())?.usd,
                    9,
                );
                verify_solana_transaction(
                    tx_id,
                    PHANTOM_WALLET.to_string(),
                    expected_amount_lamports as u64,
                )
                .await.map_err(|e| format!("Payment failed: {}", e))?;
            }
        }
    }

    let company = COMPANY_MAP.with(|map| map.borrow().get(&msg_caller()));
    let mut company_val:Company;

    match company{
        Some(val)=>company_val=val,
        None=>return Err("No company exists ".to_string())
    }

    company_val.subs=Some(subs);

    COMPANY_MAP.with(|map| map.borrow_mut().insert(msg_caller(),company_val.clone()));
    return Ok(company_val);
}

#[update]
pub fn update_company(company_data:Company)->Result<Company,String>{
    let company = COMPANY_MAP.with(|map| map.borrow().get(&msg_caller()));
    let company_val:Company;

    match company{
        Some(val)=>company_val=val,
        None=>return Err("No company exists ".to_string())
    }


    let new_company=Company{
        comp_id:msg_caller(),
        name:company_data.name,
        email:company_data.email,
        city:company_data.city,
        website:company_data.website,
        phone:company_data.phone,
        location:company_data.location,
        size:company_data.size,
        expected_size:company_data.expected_size,
        category:company_data.category,
        tagline:company_data.tagline,
        tags:company_data.tags,
        description:company_data.description,
        linked_in:company_data.linked_in,
        img:company_data.img,
        is_hiring:company_data.is_hiring,
        have_remote_jobs:company_data.have_remote_jobs,
        subs:company_val.subs,
        job_count:company_val.job_count,
        email_verified:company_val.email_verified
    };
    
    COMPANY_MAP.with(|map| map.borrow_mut().insert(msg_caller(),new_company.clone()));
    return Ok(new_company);
}

#[query]
pub fn get_company()->Result<Company,String>{
    let company=COMPANY_MAP.with(|map| map.borrow().get(&msg_caller()));
    match company {
        Some(val)=>Ok(val),
        None=>Err("No company found with this id".to_string())
    }
}

#[query]
pub fn get_company_by_principal(id:Principal)->Result<Company,String>{
    let company=COMPANY_MAP.with(|map| map.borrow().get(&id));
    match company {
        Some(val)=>Ok(val),
        None=>Err("No company found with this id".to_string())
    }
}

#[query]
fn search_companies(substring: String, page: u32) -> Vec<Company> {
    let mut results = Vec::new();
    COMPANY_MAP.with(|companies| {
        for company in companies.borrow().values() {
            if company.name.to_lowercase().contains(&substring.to_lowercase()) {
                results.push(company.clone());
            }
        }
    });

    let page_size = 10;
    let total = results.len();

    if total == 0 {
        return Vec::new();
    }

    let start = (page as usize) * page_size;
    if start >= total {
        return Vec::new();
    }

    let end = std::cmp::min(start + page_size, total);
    results[start..end].to_vec()
}

async fn generate_otp() -> String {
    let bytes = raw_rand().await.expect("Failed to get random bytes");

    assert!(bytes.len() >= 4, "Not enough random bytes returned");

    let num = u32::from_le_bytes([bytes[0], bytes[1], bytes[2], bytes[3]]);
    let otp = 100_000 + (num % 900_000);

    otp.to_string()
}

#[update]
async fn send_otp_company(name:String,email:String,user_type:String,otp:String) -> Result<String,String> {

    let request_headers = vec![
        HttpHeader {
            name: "x-api-key".to_string(),
            value: API_KEY.to_string(), 
        },
        HttpHeader {
            name: "Content-Type".to_string(),
            value: "application/json".to_string(),
        },
    ];

    let json_body = json!(
        {
            "name": name,
            "email": email,
            "userType":user_type,
            "otp":otp
        }
    );
    let request_body: Option<Vec<u8>> = Some(serde_json::to_vec(&json_body).unwrap());

    let request = HttpRequestArgs {
        url: OTP_MAIL_PROVIDER_URL.to_string(),
        max_response_bytes: None, //optional for request
        method: HttpMethod::POST,
        headers: request_headers,
        body: request_body,
        transform: Some(TransformContext {
            function: TransformFunc::new(canister_self(), "transform".to_string()),
            context: vec![],
        }),
        // transform: None, //optional for request
    };
    match http_request(&request).await {
        Ok(response) => {

            if response.status==Nat::from(201u32){
                let str_body = String::from_utf8(response.body)
                    .expect("Transformed response is not UTF-8 encoded.");
                ic_cdk::api::debug_print(format!("{:?}", str_body));


                let result: String = format!(
                    "{}. See more info of the request sent at: {}/inspect",
                    str_body, MAIL_PROVIDER_URL
                );
                Ok(result)
            }else{
                Err("Err while sending the email".to_string())
            }
            
        }
        Err(error) => {
            Err(error.to_string())
        }
    }
}

// #[ic_cdk::query]
// fn transform(raw: TransformArgs) -> HttpRequestResult {
//     let headers = vec![
//         HttpHeader {
//             name: "Content-Security-Policy".to_string(),
//             value: "default-src 'self'".to_string(),
//         },
//         HttpHeader {
//             name: "Referrer-Policy".to_string(),
//             value: "strict-origin".to_string(),
//         },
//         HttpHeader {
//             name: "Permissions-Policy".to_string(),
//             value: "geolocation=(self)".to_string(),
//         },
//         HttpHeader {
//             name: "Strict-Transport-Security".to_string(),
//             value: "max-age=63072000".to_string(),
//         },
//         HttpHeader {
//             name: "X-Frame-Options".to_string(),
//             value: "DENY".to_string(),
//         },
//         HttpHeader {
//             name: "X-Content-Type-Options".to_string(),
//             value: "nosniff".to_string(),
//         },
//     ];

//     let mut res = HttpRequestResult {
//         status: raw.response.status.clone(),
//         body: raw.response.body.clone(),
//         headers,
//         ..Default::default()
//     };

//     if res.status == 201u8 {
//         res.body = raw.response.body;
//     } else {
//         ic_cdk::api::debug_print(format!("Received an error from emailsender: err = {:?}", raw));
//     }
//     res
// }
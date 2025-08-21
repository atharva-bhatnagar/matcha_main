use candid::{types::result, Nat, Principal};
use ic_cdk::{ api::msg_caller, caller, management_canister::raw_rand, query, update};
use serde_json::json;
use crate::{constant::{API_KEY, CKBTC_DECIMALS, CKBTC_LEDGER_ID, CKUSDC_DECIMALS, CKUSDC_LEDGER_ID, FREE_SUBSCRIPTION, ICP_DECIMALS, ICP_LEDGER_ID, MAIL_PROVIDER_URL, OTP_MAIL_PROVIDER_URL, PHANTOM_WALLET, PRO_PRICE_FOR_TALENT_IN_USD, RECEIVER_WALLET}, controllers::{fetch_prices_coingecko, handle_icrc2_payment, usd_to_token_units, verify_solana_transaction, PaymentType}, state::{Otp, Talent, OTP_MAP, TALENT_MAP}};
// use getrandom::getrandom;
use ic_cdk::{
    api::canister_self,
    management_canister::{
        http_request, HttpHeader, HttpMethod, HttpRequestArgs, HttpRequestResult, TransformArgs,
        TransformContext, TransformFunc,
    },
};

#[update]
pub async fn register_talent(fname:String,lname:String,email:String)->Result<Talent,String>{
    let talent_exists = TALENT_MAP.with(|map| map.borrow().contains_key(&caller()));

    if talent_exists {
        return Err("talent already exists".to_string());
    }

    let otp=format!("{}",generate_otp().await);

    let new_talent:Talent=Talent { 
        talent_id: caller(),
        img: None, 
        fname: fname, 
        lname: lname, 
        email: email, 
        phone: None, 
        location: None, 
        position_title: None, 
        skills: None, 
        job_category: None, 
        bio: None, 
        city: None, 
        availability: None, 
        pref_job_category: None, 
        salary_range: None, 
        experience: None, 
        github: None, 
        portfolios: None, 
        linked_in: None, 
        attachments: None, 
        resume: None, 
        subs: None ,
        is_public:false,
        remote_only:false,
        email_verified:false,
    };

    //send otp email
    let send_otp_result=send_otp_talent(
        format!("{}",new_talent.fname.clone()),
        new_talent.email.clone(), 
        "talent".to_string(), 
        otp.to_string()
    ).await;

    match send_otp_result{
        _Ok=>{},
        Err(e)=>{
            return Err(e);
        }
    }

    OTP_MAP.with(|map| map.borrow_mut().insert(format!("t_{}",caller().to_text()),Otp{
        otp:otp.to_string(),
        user_id:format!("t_{}",caller().to_text())
    }));

    

    TALENT_MAP.with(|map| map.borrow_mut().insert(caller(),new_talent.clone()));
    return Ok(new_talent);
}

#[update]
pub fn verify_talent_email(user_otp:String)->Result<Talent,String>{
    let talent = TALENT_MAP.with(|map| map.borrow().get(&caller()));
    let mut talent_val:Talent;

    match talent{
        Some(val)=>talent_val=val,
        None=>return Err("No talent exists ".to_string())
    }
    let otp_id=format!("t_{}",caller().to_text());

    let otp = OTP_MAP.with(|map| map.borrow().get(&otp_id));
    let mut otp_val:Otp;

    match otp{
        Some(val)=>otp_val=val,
        None=>return Err("No otp entry exists ".to_string())
    }

    if user_otp!=otp_val.otp{
        return Err("Invalid otp".to_string());
    }

    talent_val.email_verified=true;
    TALENT_MAP.with(|map| map.borrow_mut().insert(caller(),talent_val.clone()));


    OTP_MAP.with(|map| map.borrow_mut().remove(&otp_id));
    return Ok(talent_val);
    
}

#[update]
pub async fn update_talent_sub(subs:String,pay_type:PaymentType)->Result<Talent,String>{

    let prices = fetch_prices_coingecko().await?;

    if subs!=FREE_SUBSCRIPTION.to_string(){

        match pay_type {
            PaymentType::ICP=>{
                let smallest_amount=usd_to_token_units(
                    PRO_PRICE_FOR_TALENT_IN_USD as f64, 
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
                    PRO_PRICE_FOR_TALENT_IN_USD as f64, 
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
                    PRO_PRICE_FOR_TALENT_IN_USD as f64, 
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
                    PRO_PRICE_FOR_TALENT_IN_USD as f64,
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

    let talent = TALENT_MAP.with(|map| map.borrow().get(&caller()));
    let mut talent_val:Talent;

    match talent{
        Some(val)=>talent_val=val,
        None=>return Err("No Talent exists ".to_string())
    }

    talent_val.subs=Some(subs);

    TALENT_MAP.with(|map| map.borrow_mut().insert(caller(),talent_val.clone()));
    return Ok(talent_val);
}

#[update]
pub fn update_talent(talent_data:Talent)->Result<Talent,String>{
    let talent = TALENT_MAP.with(|map| map.borrow().get(&caller()));
    let talent_val:Talent;

    match talent{
        Some(val)=>talent_val=val,
        None=>return Err("No Talent exists ".to_string())
    }

    let new_talent=Talent { 
        talent_id: caller(), 
        img:talent_data.img,
        fname: talent_data.fname, 
        lname: talent_data.lname, 
        email: talent_data.email, 
        phone: talent_data.phone, 
        location: talent_data.location, 
        position_title: talent_data.position_title, 
        skills: talent_data.skills, 
        job_category:talent_data.job_category, 
        bio: talent_data.bio, 
        city: talent_data.city, 
        availability: talent_data.availability, 
        pref_job_category: talent_data.pref_job_category, 
        salary_range: talent_data.salary_range, 
        experience: talent_data.experience, 
        github: talent_data.github, 
        linked_in: talent_data.linked_in, 
        attachments: talent_data.attachments, 
        resume: talent_data.resume ,
        portfolios:talent_data.portfolios,
        subs:talent_val.subs,
        is_public:talent_data.is_public,
        remote_only:talent_data.remote_only,
        email_verified:talent_val.email_verified
    };

    
    TALENT_MAP.with(|map| map.borrow_mut().insert(caller(),new_talent.clone()));
    return Ok(new_talent);
}

#[query]
pub fn get_talent()->Result<Talent,String>{
    let talent=TALENT_MAP.with(|map| map.borrow().get(&caller()));
    match talent {
        Some(val)=>Ok(val),
        None=>Err("No talent found with this id".to_string())
    }
}

#[query]
pub fn get_talent_by_principal(id:Principal)->Result<Talent,String>{
    let talent: Option<Talent>=TALENT_MAP.with(|map| map.borrow().get(&id));
    match talent {
        Some(val)=>Ok(val),
        None=>Err("No talent found with this id".to_string())
    }
}

#[query]
fn search_talents(substring: String, page: u32) -> Vec<Talent> {
    let mut results = Vec::new();
    TALENT_MAP.with(|talents| {
        for talent in talents.borrow().values() {
            let name=talent.fname.clone()+&talent.lname.clone();
            if name.to_lowercase().contains(&substring.to_lowercase()) && talent.is_public {
                results.push(talent.clone());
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

    // Make sure we have at least 4 bytes
    assert!(bytes.len() >= 4, "Not enough random bytes returned");

    let num = u32::from_le_bytes([bytes[0], bytes[1], bytes[2], bytes[3]]);
    let otp = 100_000 + (num % 900_000);

    otp.to_string()
}
#[update]
async fn send_otp_talent(name:String,email:String,user_type:String,otp:String) -> Result<String,String> {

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
                Err("Failed to send otp through email".to_string())
            }
        }
        Err(error) => {
            Err(error.to_string())
        }
    }
}

// #[ic_cdk::query]
// fn transform_t(raw: TransformArgs) -> HttpRequestResult {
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
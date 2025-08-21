use candid::Principal;
use ic_cdk::{ api::msg_caller, caller, management_canister::raw_rand, query, update};
use crate::{constant::{API_KEY, MAIL_PROVIDER_URL}, controllers::is_admin, state::{Company, Talent, WaitlistItem, USER_WAITLIST}, types::{CompanyWaitlistData, TalentWaitlistData}};

use ic_cdk::{
    api::canister_self,
    management_canister::{
        http_request, HttpHeader, HttpMethod, HttpRequestArgs, HttpRequestResult, TransformArgs,
        TransformContext, TransformFunc,
    },
};
use serde_json::json;
// #[update]
// pub fn add_to_waitlist(email:String)->Result<String,String>{
    
//     let already_waitlist=USER_WAITLIST.with(|map| map.borrow().iter().any(|el| el==WaitlistItem{email:email.clone()}));
//     if already_waitlist{
//         return Err("Already in the waitlist".to_string());
//     };

//     let inserted = USER_WAITLIST.with(|arr| arr.borrow_mut().push(&WaitlistItem{email:email}));

//     if inserted.is_err(){
//         return Err("Error while updating to waitlist, try again some time".to_string())
//     };
//     return Ok("Added to waitlist".to_string());
// }

// #[query]
// pub fn get_waitlist()->Result<Vec<WaitlistItem>,String>{
//     let waitlist:Vec<WaitlistItem>=USER_WAITLIST.with(|vec| vec.borrow().iter().collect());
//     return Ok(waitlist)
// }

#[update]
pub async fn add_to_waitlist(user:WaitlistItem)->Result<String,String>{
    let id:String;
    match user{
        WaitlistItem::Company{data}=>{
            id=format!("c_{}",data.email);
            let user_exists = USER_WAITLIST.with(|map| map.borrow().contains_key(&id.clone()));

            if user_exists{
                return Err("already in the waitlist".to_string());
            };

            let mut new_company=data;
            new_company.id=id.clone();
            new_company.email_sub=true;
            new_company.cancel = format!("{}",generate_otp().await);

            let waitlist_item:WaitlistItem=WaitlistItem::Company { data: new_company.clone() };

            

            USER_WAITLIST.with(|map| map.borrow_mut().insert(id,waitlist_item));
            let send_mail_result=send_waitlist_welcome_email(new_company.name.clone(), new_company.email.clone(), "company".to_string(),new_company.cancel.clone()).await;
            match send_mail_result {
                _Ok=>{},
                Err(e)=>{
                    return Err(e);
                }
            }
            return Ok("Added to the waitlist".to_string())
        },
        WaitlistItem::Talent{data}=>{
            id=format!("t_{}",data.email);
            let user_exists = USER_WAITLIST.with(|map| map.borrow().contains_key(&id.clone()));

            if user_exists{
                return Err("already in the waitlist".to_string());
            };

            let mut new_talent=data;
            new_talent.id=id.clone();
            new_talent.email_sub=true;
            new_talent.cancel = format!("{}",generate_otp().await);

            let waitlist_item:WaitlistItem=WaitlistItem::Talent { data: new_talent.clone() };

            
            USER_WAITLIST.with(|map| map.borrow_mut().insert(id,waitlist_item));
            let send_mail_result=send_waitlist_welcome_email(new_talent.name.clone(), new_talent.email.clone(), "talent".to_string(),new_talent.cancel.clone()).await;
            match send_mail_result {
                _Ok=>{},
                Err(e)=>{
                    return Err(e);
                }
            }

            return Ok("Added to the waitlist".to_string())
        }
    };

}

#[update]
pub async fn admin_add_to_waitlist(user:WaitlistItem)->Result<String,String>{
    let id:String;

    if !is_admin(msg_caller()) &&!ic_cdk::api::is_controller(&msg_caller()){
        return Err("Admin reserved call".to_string())
    }

    match user{
        WaitlistItem::Company{data}=>{
            id=format!("c_{}",data.email);
            let user_exists = USER_WAITLIST.with(|map| map.borrow().contains_key(&id.clone()));

            if user_exists{
                return Err("already in the waitlist".to_string());
            };

            let mut new_company=data;
            new_company.id=id.clone();
            let waitlist_item:WaitlistItem=WaitlistItem::Company { data: new_company.clone() };

            

            USER_WAITLIST.with(|map| map.borrow_mut().insert(id,waitlist_item));
            return Ok("Added to the waitlist".to_string())
        },
        WaitlistItem::Talent{data}=>{
            id=format!("t_{}",data.email);
            let user_exists = USER_WAITLIST.with(|map| map.borrow().contains_key(&id.clone()));

            if user_exists{
                return Err("already in the waitlist".to_string());
            };

            let mut new_talent=data;
            new_talent.id=id.clone();
            let waitlist_item:WaitlistItem=WaitlistItem::Talent { data: new_talent.clone() };

            
            USER_WAITLIST.with(|map| map.borrow_mut().insert(id,waitlist_item));

            return Ok("Added to the waitlist".to_string())
        }
    };

}

#[query]
pub fn get_waitlist_data(page:u32,p_size:u32)->Result<Vec<WaitlistItem>,String>{

    if !is_admin(msg_caller()) &&!ic_cdk::api::is_controller(&msg_caller()){
        return Err("Admin reserved call".to_string())
    }

    let mut results = Vec::new();
    USER_WAITLIST.with(|waitlist| {
        for user in waitlist.borrow().values() {
            results.push(user);
        }
    });

    let page_size:usize=p_size as usize;
    let total = results.len();

    if total == 0 {
        return Ok(Vec::new());
    }

    let start = (page as usize) * page_size;
    if start >= total {
        return Ok(Vec::new());
    }

    let end = std::cmp::min(start + page_size, total);
    return Ok(results[start..end].to_vec())
}

#[query]
pub fn get_maillist_data(page:u32,p_size:u32)->Result<Vec<WaitlistItem>,String>{

    if !is_admin(msg_caller()) &&!ic_cdk::api::is_controller(&msg_caller()){
        return Err("Admin reserved call".to_string())
    }

    let mut results = Vec::new();
    USER_WAITLIST.with(|waitlist| {
        for user in waitlist.borrow().values() {
            match user.clone() {
                WaitlistItem::Company { data }=>{
                    if data.email_sub{
                        results.push(user);
                    }
                },
                WaitlistItem::Talent { data }=>{
                    if data.email_sub{
                        results.push(user);
                    }
                }
            }
        }
    });

    let page_size:usize=p_size as usize;
    let total = results.len();

    if total == 0 {
        return Ok(Vec::new());
    }

    let start = (page as usize) * page_size;
    if start >= total {
        return Ok(Vec::new());
    }

    let end = std::cmp::min(start + page_size, total);
    return Ok(results[start..end].to_vec())
}

#[query]
pub fn get_waitlist_size()->Result<u32,String>{
    
    if !is_admin(msg_caller()) &&!ic_cdk::api::is_controller(&msg_caller()){
        return Err("Admin reserved call".to_string())
    }

    let mut size=0;
    USER_WAITLIST.with(|waitlist| {
        for user in waitlist.borrow().values() {
            size+=1;
        }
    });
    return Ok(size);
}

#[query]
pub fn get_maillist_size()->Result<u32,String>{
    
    if !is_admin(msg_caller()) &&!ic_cdk::api::is_controller(&msg_caller()){
        return Err("Admin reserved call".to_string())
    }

    let mut size=0;
    USER_WAITLIST.with(|waitlist| {
        for user in waitlist.borrow().values() {
            match user{
                WaitlistItem::Company { data }=>{
                    if data.email_sub{
                        size+=1;
                    }
                },
                WaitlistItem::Talent { data }=>{
                    if data.email_sub{
                        size+=1;
                    }
                }
            }
        }
    });
    return Ok(size);
}


#[update]
pub fn unsubscribe_email(id:String,code:String)->Result<String,String>{
    let user=USER_WAITLIST.with(|map| map.borrow().get(&id.clone()));

    match user{
        Some(user_v)=>{
            match user_v{
                WaitlistItem::Company{mut data}=>{
                    if data.cancel != code{
                        return Err("Not authenticated to unsubscribe, Invalid code".to_string())
                    };
                    data.email_sub=false;
                    let user_val=WaitlistItem::Company { data:data };
                    USER_WAITLIST.with(|map| map.borrow_mut().insert(id,user_val));
                    return Ok("Unsubscribed from the email list".to_string())
                },
                WaitlistItem::Talent{mut data}=>{
                    if data.cancel != code{
                        return Err("Not authenticated to unsubscribe, Invalid code".to_string())
                    };
                    data.email_sub=false;
                    let user_val=WaitlistItem::Talent { data:data };
                    USER_WAITLIST.with(|map| map.borrow_mut().insert(id,user_val));
                    return Ok("Unsubscribed from the email list".to_string())
                }
            }    
        },
        None=>{
            return Err("User not found in waitlist".to_string())
        }
    }
}

#[update]
pub fn opt_out(id:String,code:String)->Result<String,String>{
    let user=USER_WAITLIST.with(|map| map.borrow().get(&id.clone()));

    match user{
        Some(user_v)=>{
            match user_v {
                WaitlistItem::Company { data }=>{
                    if data.cancel != code{
                        return Err("Not authenticated to opt out, Invalid code".to_string())
                    };
                    USER_WAITLIST.with(|map| map.borrow_mut().remove(&id));
                    return Ok("Opted out of the waitlist".to_string())
                },
                WaitlistItem::Talent { data }=>{
                    if data.cancel != code{
                        return Err("Not authenticated to opt out, Invalid code".to_string())
                    };
                    USER_WAITLIST.with(|map| map.borrow_mut().remove(&id));
                    return Ok("Opted out of the waitlist".to_string())
                }
            }
        },
        None=>{
            return Err("User not found in waitlist".to_string())
        }
    }
}

#[update]
pub fn remove_from_waitlist(id:String)->Result<String,String>{
    if !is_admin(msg_caller()) &&!ic_cdk::api::is_controller(&msg_caller()){
        return Err("Admin reserved call".to_string())
    }

    USER_WAITLIST.with(|map| map.borrow_mut().remove(&id));
    return Ok("user removed from waitlist".to_string());
}

#[update]
async fn send_waitlist_welcome_email(name:String,email:String,user_type:String,code:String) -> Result<String,String> {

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
            "code":code
        }
    );
    let request_body: Option<Vec<u8>> = Some(serde_json::to_vec(&json_body).unwrap());

    let request = HttpRequestArgs {
        url: MAIL_PROVIDER_URL.to_string(),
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

            let str_body = String::from_utf8(response.body)
                .expect("Transformed response is not UTF-8 encoded.");
            ic_cdk::api::debug_print(format!("{:?}", str_body));


            let result: String = format!(
                "{}. See more info of the request sent at: {}/inspect",
                str_body, MAIL_PROVIDER_URL
            );
            Ok(result)
        }
        Err(error) => {
            Err(error.to_string())
        }
    }
}

#[ic_cdk::query]
fn transform(raw: TransformArgs) -> HttpRequestResult {
    let headers = vec![
        HttpHeader {
            name: "Content-Security-Policy".to_string(),
            value: "default-src 'self'".to_string(),
        },
        HttpHeader {
            name: "Referrer-Policy".to_string(),
            value: "strict-origin".to_string(),
        },
        HttpHeader {
            name: "Permissions-Policy".to_string(),
            value: "geolocation=(self)".to_string(),
        },
        HttpHeader {
            name: "Strict-Transport-Security".to_string(),
            value: "max-age=63072000".to_string(),
        },
        HttpHeader {
            name: "X-Frame-Options".to_string(),
            value: "DENY".to_string(),
        },
        HttpHeader {
            name: "X-Content-Type-Options".to_string(),
            value: "nosniff".to_string(),
        },
    ];

    let mut res = HttpRequestResult {
        status: raw.response.status.clone(),
        body: raw.response.body.clone(),
        headers,
        ..Default::default()
    };

    if res.status == 201u8 {
        res.body = raw.response.body;
    } else {
        ic_cdk::api::debug_print(format!("Received an error from emailsender: err = {:?}", raw));
    }
    res
}

async fn generate_otp() -> String {
    let bytes = raw_rand().await.expect("Failed to get random bytes");

    // Make sure we have at least 4 bytes
    assert!(bytes.len() >= 4, "Not enough random bytes returned");

    let num = u32::from_le_bytes([bytes[0], bytes[1], bytes[2], bytes[3]]);
    let otp = 100_000 + (num % 900_000);

    otp.to_string()
}
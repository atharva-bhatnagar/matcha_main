use candid::Principal;
use ic_cdk::{api::msg_caller, query, update};
use crate::{ADMIN_LIST};

#[query]
pub fn get_all_admins()->Result<Vec<Principal>,String>{

    if !is_admin(msg_caller()) && !ic_cdk::api::is_controller(&msg_caller()) {
        return Err("Admin reserved call".to_string())
    }

    let admins:Vec<Principal> =  ADMIN_LIST.with(|vec| vec.borrow().iter().collect());
    return  Ok(admins);
}

#[update]
pub fn add_admin(id:Principal)->Result<String, String>{

    if !is_admin(msg_caller()) && !ic_cdk::api::is_controller(&msg_caller()) {
        return Err("Admin reserved call".to_string())
    }

    let admins=ADMIN_LIST.with(|map| map.borrow().iter().any(|el| el==id));
    if admins{
        return Err("Already an admin".to_string());
    };

    let  inserted=ADMIN_LIST.with(|arr| arr.borrow_mut().push(&id));

    if inserted.is_err(){
        return Err("Error updating new admin".to_string());
    };
    return Ok("new admin added".to_string());
}

#[query]
pub fn check_admin()->bool{
    let contains=ADMIN_LIST.with(|arr| arr.borrow().iter().find(|&p| p==msg_caller()));

    if contains.is_none(){
        return false
    }

    return true
}

pub fn is_admin(caller:Principal)->bool{
    let contains=ADMIN_LIST.with(|arr| arr.borrow().iter().find(|&p| p==caller));

    if contains.is_none(){
        return false
    }

    return true
}
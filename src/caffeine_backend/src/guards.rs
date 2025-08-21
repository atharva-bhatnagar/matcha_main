use candid::Principal;
use ic_cdk::{api::msg_caller};


pub fn check_anonymous() -> Result<(), String> {
    if msg_caller() == Principal::anonymous() {
        return Err(String::from("Restricted for Anonymous users"));
    }
    Ok(())
}
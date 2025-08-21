use candid::{CandidType, Nat, Principal};
use serde::{Deserialize, Serialize};
use serde_bytes::ByteBuf;

#[derive(Clone, Debug, Serialize, Deserialize, CandidType,PartialEq)]
pub enum TagType{
    Creative,
    Management,
    Tech
}

// asset canister types

#[derive(Clone, CandidType, Serialize, Deserialize)]
pub struct CoverImageData {
    pub content: Option<ByteBuf>,  // The image content for the cover image
    pub ledger_id: Principal,      // Ledger ID associated with the cover image
    // Additional parameters specific to cover images can be added here if needed
}

// #[derive(CandidType, Clone, Debug, Default, Deserialize, Serialize)]
// pub struct CreateFileInput {
//     // pub parent: u32,
//     pub name: String,
//     pub content_type: String,
//     pub size: Option<Nat>, // if provided, can be used to detect the file is fully filled
//     pub content: Option<ByteBuf>, // should <= 1024 * 1024 * 2 - 1024
//     pub status: Option<i8>, // when set to 1, the file must be fully filled, and hash must be provided
//     pub hash: Option<ByteBuf>, // recommend sha3 256
//     pub ert: Option<String>,
//     pub crc32: Option<u32>,
// }

#[derive(CandidType, Clone, Debug, Default, Deserialize, Serialize, PartialEq)]
pub struct CompanyWaitlistData{
    pub name:String,
    pub email:String,
    pub website:String,
    pub head_count:String,
    pub location:String,
    pub industry:String,
    pub subscription:String,
    pub id:String,
    pub email_sub:bool,
    pub cancel:String
}

#[derive(CandidType, Clone, Debug, Default, Deserialize, Serialize, PartialEq)]
pub struct TalentWaitlistData{
    pub name:String,
    pub email:String,
    pub country:String,
    pub city:String,
    pub bio:String,
    pub subscription:String,
    pub id:String,
    pub role:String,
    pub exp:String,
    pub availability:String,
    pub rate:String,
    pub is_public:bool,
    pub looking_actively:bool,
    pub email_sub:bool,
    pub cancel:String
}

#[derive(CandidType, Clone, Debug, Default, Deserialize, Serialize, PartialEq)]
pub struct Message{
    pub read:bool,
    pub sender:String,
    pub msg:String
}

#[derive(CandidType, Clone, Debug, Default, Deserialize, Serialize, PartialEq)]
pub struct MessageResp{
    pub messages:Vec<Message>,
    pub unread:u32
}

#[derive(Clone, CandidType, Serialize, Deserialize)]
pub struct ProfileImageData {
    pub content: Option<ByteBuf>,
    // You can add more fields if necessary
}

pub type ReturnResult = Result<u32, String>;
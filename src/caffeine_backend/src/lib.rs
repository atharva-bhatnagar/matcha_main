use ic_cdk_macros::*;
mod state;
mod types;
mod constant;
mod controllers;
mod guards;
use guards::*;
use state::*;
use controllers::*;
use state::*;
use types::*;
use constant::*;
use candid::Principal;
use ic_cdk::{
    api::canister_self,
    management_canister::{
        http_request, HttpHeader, HttpMethod, HttpRequestArgs, HttpRequestResult, TransformArgs,
        TransformContext, TransformFunc,
    },
};
use ic_oss_can::*;
use ic_oss_types::file::*;
use serde_bytes::ByteBuf;
use ic_oss_can::types::FileId;
// use ic_oss_types::file::FileId;

// ic_oss_can::ic_oss_fs!();

ic_cdk::export_candid!();
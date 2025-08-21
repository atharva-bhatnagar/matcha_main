use std::collections::BTreeSet;
use std::fs;

use candid::Principal;
use ic_cdk::{caller, query, update};
use ic_oss_can::types::FileId;

use crate::state::{guard_owner, guard_owner_or_reader, AclEntry};
use crate::{state::ACL};

#[update]
pub fn register_resume(file_id: FileId, initial_readers: Option<Vec<Principal>>) -> Result<String, String> {
    let owner = caller();
    let mut readers: BTreeSet<Principal> = BTreeSet::new();
    if let Some(v) = initial_readers {
        readers.extend(v);
    }
    ACL.with(|m| {
        m.borrow_mut().insert(file_id, AclEntry { owner, readers });
    });
    Ok("Resume added".to_string())
}

pub fn share_resume(file_id: FileId, with: Principal) -> Result<String, String> {
    let mut entry = guard_owner(file_id.clone())?; // only owner may share
    entry.readers.insert(with);
    ACL.with(|m| {
        m.borrow_mut().insert(file_id, entry);
    });
    Ok("resume shared".to_string())
}

pub fn revoke_access(file_id: FileId, from: Principal) -> Result<String, String> {
    let mut entry = guard_owner(file_id.clone())?; // only owner may revoke
    entry.readers.remove(&from);
    ACL.with(|m| {
        m.borrow_mut().insert(file_id, entry);
    });
    Ok("access revoked".to_string())
}



#[query]
pub fn list_my_resumes() -> Vec<FileId> {
    let me = caller();
    ACL.with(|m| {
        m.borrow()
            .iter()
            .filter_map(|(fid, e)| if e.owner == me { Some(fid) } else { None })
            .collect()
    })
}

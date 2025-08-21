use candid::{CandidType, Principal};
use ciborium::{from_reader, into_writer};
use ic_cdk::api::is_controller;
use ic_cdk::{caller, init, post_upgrade, pre_upgrade, query, update};
use ic_oss_can::types::FileId;
use ic_stable_structures::memory_manager::{MemoryId, MemoryManager, VirtualMemory};
use ic_stable_structures::{
    storable::Bound::{self, Unbounded},
    DefaultMemoryImpl, StableBTreeMap, StableVec, Storable,StableCell
};
use rand::{rngs::StdRng,SeedableRng,RngCore};
use serde::{Deserialize, Serialize};
use std::borrow::Cow;
use std::cell::RefCell;
use std::collections::BTreeSet;
use std::time::Duration;

use crate::types::{CompanyWaitlistData, Message, TagType, TalentWaitlistData};

type Memory = VirtualMemory<DefaultMemoryImpl>;

thread_local! {
    static RNG: RefCell<Option<StdRng>> = const { RefCell::new(None) };
}

async fn set_rand() {
    let rr = ic_cdk::management_canister::raw_rand()
        .await
        .expect("failed to get random bytes");
    let mut seed = [0u8; 32];
    seed.copy_from_slice(&rr);
    RNG.with(|rng| {
        *rng.borrow_mut() = Some(StdRng::from_seed(seed));
    });
}

fn custom_getrandom(buf: &mut [u8]) -> Result<(), getrandom::Error> {
    RNG.with(|rng| rng.borrow_mut().as_mut().unwrap().fill_bytes(buf));
    Ok(())
}

pub fn init_rand() {
    ic_cdk_timers::set_timer(Duration::from_secs(0), || ic_cdk::spawn(set_rand()));
    // getrandom::register_custom_getrandom!(custom_getrandom);
}

const ACL_MEMORY_ID: MemoryId = MemoryId::new(13);
const STATE_MEMORY_ID: MemoryId = MemoryId::new(14);
const FS_DATA_MEMORY_ID: MemoryId = MemoryId::new(15);

thread_local! {
    static MEMORY_MANAGER:RefCell<MemoryManager<DefaultMemoryImpl>>=RefCell::new(MemoryManager::init(DefaultMemoryImpl::default()));

    pub static USER_WAITLIST:RefCell<StableBTreeMap<String,WaitlistItem,Memory>>=RefCell::new(StableBTreeMap::new(
        MEMORY_MANAGER.with(|m| m.borrow().get(MemoryId::new(1)))
    ));

    pub static TALENT_MAP:RefCell<StableBTreeMap<Principal,Talent,Memory>>=RefCell::new(StableBTreeMap::new(
        MEMORY_MANAGER.with(|m| m.borrow().get(MemoryId::new(2)))
    ));

    pub static COMPANY_MAP:RefCell<StableBTreeMap<Principal,Company,Memory>>=RefCell::new(StableBTreeMap::new(
        MEMORY_MANAGER.with(|m| m.borrow().get(MemoryId::new(3)))
    ));

    pub static COMPANY_TO_JOB_MAP:RefCell<StableBTreeMap<Principal,CompanyJobData,Memory>>=RefCell::new(StableBTreeMap::new(
        MEMORY_MANAGER.with(|m| m.borrow().get(MemoryId::new(4)))
    ));

    pub static IMAGE_MAP: RefCell<StableBTreeMap<String, ImageIdWrapper, Memory>> = RefCell::new(StableBTreeMap::new(
        MEMORY_MANAGER.with(|m| m.borrow().get(MemoryId::new(5)))
    ));

    pub static JOB_MAP: RefCell<StableBTreeMap<String, Job, Memory>> = RefCell::new(StableBTreeMap::new(
        MEMORY_MANAGER.with(|m| m.borrow().get(MemoryId::new(6)))
    ));

    pub static APPLICATION_MAP: RefCell<StableBTreeMap<String, Application, Memory>> = RefCell::new(StableBTreeMap::new(
        MEMORY_MANAGER.with(|m| m.borrow().get(MemoryId::new(7)))
    ));

    pub static TALENT_TO_APPLICATION_MAP: RefCell<StableBTreeMap<Principal, TalentToApplicationData, Memory>> = RefCell::new(StableBTreeMap::new(
        MEMORY_MANAGER.with(|m| m.borrow().get(MemoryId::new(8)))
    ));

    pub static JOB_TO_APPLICATION_MAP: RefCell<StableBTreeMap<String, JobToApplicationData, Memory>> = RefCell::new(StableBTreeMap::new(
        MEMORY_MANAGER.with(|m| m.borrow().get(MemoryId::new(9)))
    ));

    pub static OTP_MAP: RefCell<StableBTreeMap<String, Otp, Memory>> = RefCell::new(StableBTreeMap::new(
        MEMORY_MANAGER.with(|m| m.borrow().get(MemoryId::new(10)))
    ));

    pub static CHAT_MAP: RefCell<StableBTreeMap<String, Chat, Memory>> = RefCell::new(StableBTreeMap::new(
        MEMORY_MANAGER.with(|m| m.borrow().get(MemoryId::new(11)))
    ));

    pub static MESSAGE_MAP: RefCell<StableBTreeMap<String, MessageList, Memory>> = RefCell::new(StableBTreeMap::new(
        MEMORY_MANAGER.with(|m| m.borrow().get(MemoryId::new(12)))
    ));

    pub static ACL: RefCell<StableBTreeMap<FileId, AclEntry, Memory>> = RefCell::new(
        StableBTreeMap::init(MEMORY_MANAGER.with_borrow(|m| m.get(ACL_MEMORY_ID)))
    );

    // App state (e.g., default visibility)
    pub static STATE_STORE: RefCell<StableCell<AppState, Memory>> = RefCell::new(
        StableCell::init(MEMORY_MANAGER.with_borrow(|m| m.get(STATE_MEMORY_ID)), AppState { default_visibility: 0 })
        .expect("init STATE_STORE")
    );

    // Required by ic_oss_can macro: chunks store
    pub static FS_CHUNKS_STORE: RefCell<StableBTreeMap<FileId, ic_oss_can::types::Chunk, Memory>> = RefCell::new(
        StableBTreeMap::init(MEMORY_MANAGER.with_borrow(|m| m.get(FS_DATA_MEMORY_ID)))
    );

    pub static ADMIN_LIST:RefCell<StableVec<Principal,Memory>>=RefCell::new(StableVec::new(
        MEMORY_MANAGER.with(|m| m.borrow().get(MemoryId::new(16)))
    ).unwrap());
}

ic_oss_can::ic_oss_fs!();

mod state {
    use super::*;
    pub fn with<R>(f: impl FnOnce(&AppState) -> R) -> R {
        STATE_STORE.with(|c| f(&c.borrow().get()))
    }
    pub fn with_mut<R>(f: impl FnOnce(&mut AppState) -> R) -> R {
        STATE_STORE.with(|c| {
            let mut cell = c.borrow_mut();
            let mut s = cell.get().clone();
            let out = f(&mut s);
            cell.set(s).expect("set state");
            out
        })
    }
}

pub fn guard_controller() -> Result<(), String> {
    let who = caller();
    if is_controller(&who) {
        Ok(())
    } else {
        Err("not a controller".into())
    }
}

pub fn guard_owner_or_reader(file_id: FileId) -> Result<AclEntry, String> {
    let who = caller();
    ACL.with(|m| {
        m.borrow()
            .get(&file_id)
            .ok_or("file not registered".to_string())
            .and_then(|e| {
                if e.owner == who || e.readers.contains(&who) {
                    Ok(e)
                } else {
                    Err("access denied".into())
                }
            })
    })
}

pub fn guard_owner(file_id: FileId) -> Result<AclEntry, String> {
    let who = caller();
    ACL.with(|m| {
        m.borrow()
            .get(&file_id)
            .ok_or("file not registered".to_string())
            .and_then(|e| {
                if e.owner == who {
                    Ok(e)
                } else {
                    Err("only owner".into())
                }
            })
    })
}

// ---------------- Admin helpers to configure ic-oss FS layer
#[update]
pub fn admin_set_managers(managers: Vec<Principal>) -> Result<String, String> {
    guard_controller()?;
    let set = managers.into_iter().collect();
    fs::set_managers(set);
    Ok("manager adeded".to_string())
}

#[update]
pub fn admin_set_visibility(visibility: u8) -> Result<String, String> {
    guard_controller()?;
    fs::set_visibility(visibility);
    state::with_mut(|s| s.default_visibility = visibility);
    Ok("Viibility updated".to_string())
}

#[update]
pub fn admin_set_max_file_size(size: u64) -> Result<String, String> {
    guard_controller()?;
    fs::set_max_file_size(size);
    Ok("max file size updated".to_string())
}

// storables

#[derive(Clone, Debug, Serialize, Deserialize, CandidType)]
pub struct Application {
    pub job_id: String,
    pub talent_id: Principal,
    pub status: String,
    pub app_id: String,
    pub comp_id: Principal,
    pub applied_on: String,
}

// Implement the Storable trait for Application
impl Storable for Application {
    const BOUND: Bound = Unbounded;

    fn to_bytes(&self) -> Cow<[u8]> {
        let serialized = serde_cbor::to_vec(self).expect("Failed to serialize Application");
        Cow::Owned(serialized)
    }

    fn from_bytes(bytes: Cow<[u8]>) -> Self {
        serde_cbor::from_slice(&bytes).expect("Failed to deserialize Application")
    }
}

#[derive(Clone, Debug, Serialize, Deserialize, CandidType)]
pub struct Job {
    pub job_id: String,
    pub comp_id: Principal,
    pub pos_title: String,
    pub exp_req: String,
    pub location: String,
    pub work_hrs: String,
    pub skills: Vec<String>,
    pub salary: String,
    pub category: String,
    pub desc: String,
    pub key_resp: String,
    pub opt_req: String,
    pub add_benefits: String,
    pub is_remote: bool,
    pub open: bool,
    pub valid_time: u64,
    pub app_count: u32,
}

// Implement the Storable trait for Job
impl Storable for Job {
    const BOUND: Bound = Unbounded;

    fn to_bytes(&self) -> Cow<[u8]> {
        let serialized = serde_cbor::to_vec(self).expect("Failed to serialize Job");
        Cow::Owned(serialized)
    }

    fn from_bytes(bytes: Cow<[u8]>) -> Self {
        serde_cbor::from_slice(&bytes).expect("Failed to deserialize Job")
    }
}

#[derive(Clone, Serialize, Deserialize, CandidType)]
pub struct Talent {
    pub talent_id: Principal,
    pub img: Option<String>,
    pub fname: String,
    pub lname: String,
    pub email: String,
    pub phone: Option<String>,
    pub location: Option<String>,
    pub position_title: Option<String>,
    pub skills: Option<Vec<String>>,
    pub job_category: Option<String>,
    pub bio: Option<String>,
    pub city: Option<String>,
    pub availability: Option<String>,
    pub pref_job_category: Option<String>,
    pub salary_range: Option<String>,
    pub experience: Option<String>,
    pub github: Option<String>,
    pub portfolios: Option<Vec<String>>,
    pub linked_in: Option<String>,
    pub attachments: Option<Vec<String>>,
    pub resume: Option<FileId>,
    pub subs: Option<String>,
    pub is_public: bool,
    pub remote_only: bool,
    pub email_verified: bool,
}

// Implement the Storable trait for Talent
impl Storable for Talent {
    const BOUND: Bound = Unbounded;

    fn to_bytes(&self) -> Cow<[u8]> {
        let serialized = serde_cbor::to_vec(self).expect("Failed to serialize Talent");
        Cow::Owned(serialized)
    }

    fn from_bytes(bytes: Cow<[u8]>) -> Self {
        serde_cbor::from_slice(&bytes).expect("Failed to deserialize Talent")
    }
}

#[derive(Clone, Debug, Serialize, Deserialize, CandidType)]
pub struct Company {
    pub comp_id: Principal,
    pub name: String,
    pub email: String,
    pub website: String,
    pub phone: Option<String>,
    pub location: Option<String>,
    pub city: Option<String>,
    pub size: Option<String>,
    pub expected_size: Option<String>,
    pub category: Option<String>,
    pub tagline: Option<String>,
    pub tags: Option<Vec<String>>,
    pub description: Option<String>,
    pub linked_in: Option<String>,
    pub img: Option<String>,
    pub is_hiring: bool,
    pub have_remote_jobs: bool,
    pub subs: Option<String>,
    pub job_count: u32,
    pub email_verified: bool,
}

// Implement the Storable trait for Company
impl Storable for Company {
    const BOUND: Bound = Unbounded;

    fn to_bytes(&self) -> Cow<[u8]> {
        let serialized = serde_cbor::to_vec(self).expect("Failed to serialize Company");
        Cow::Owned(serialized)
    }

    fn from_bytes(bytes: Cow<[u8]>) -> Self {
        serde_cbor::from_slice(&bytes).expect("Failed to deserialize Company")
    }
}

#[derive(Clone, Debug, Serialize, Deserialize, CandidType, PartialEq)]
pub enum WaitlistItem {
    Company { data: CompanyWaitlistData },
    Talent { data: TalentWaitlistData },
}

// Implement the Storable trait for HiredToJobsList
impl Storable for WaitlistItem {
    //   const BOUND: Bound = Bound::Bounded { max_size: 640, is_fixed_size: false };
    const BOUND: Bound = Unbounded;

    fn to_bytes(&self) -> Cow<[u8]> {
        let serialized = serde_cbor::to_vec(self).expect("Failed to serialize WaitlistItem");
        Cow::Owned(serialized)
    }

    fn from_bytes(bytes: Cow<[u8]>) -> Self {
        serde_cbor::from_slice(&bytes).expect("Failed to deserialize WaitlistItem")
    }
}

#[derive(Clone, Debug, Serialize, Deserialize, CandidType, PartialEq)]
pub struct CompanyJobData {
    pub jobs: Vec<String>,
}

// Implement the Storable trait for CompanyJobData
impl Storable for CompanyJobData {
    // const BOUND: Bound = Bound::Bounded { max_size: 640, is_fixed_size: false };
    const BOUND: Bound = Unbounded;

    fn to_bytes(&self) -> Cow<[u8]> {
        let serialized = serde_cbor::to_vec(self).expect("Failed to serialize CompanyJobData");
        Cow::Owned(serialized)
    }

    fn from_bytes(bytes: Cow<[u8]>) -> Self {
        serde_cbor::from_slice(&bytes).expect("Failed to deserialize CompanyJobData")
    }
}

#[derive(Clone, Debug, Serialize, Deserialize, CandidType, PartialEq)]
pub struct JobToApplicationData {
    pub applications: Vec<String>,
}

// Implement the Storable trait for JobToApplicationData
impl Storable for JobToApplicationData {
    // const BOUND: Bound = Bound::Bounded { max_size: 640, is_fixed_size: false };
    const BOUND: Bound = Unbounded;

    fn to_bytes(&self) -> Cow<[u8]> {
        let serialized =
            serde_cbor::to_vec(self).expect("Failed to serialize JobToApplicationData");
        Cow::Owned(serialized)
    }

    fn from_bytes(bytes: Cow<[u8]>) -> Self {
        serde_cbor::from_slice(&bytes).expect("Failed to deserialize JobToApplicationData")
    }
}

#[derive(Clone, Debug, Serialize, Deserialize, CandidType, PartialEq)]
pub struct TalentToApplicationData {
    pub applications: Vec<String>,
}

// Implement the Storable trait for TalentToApplicationData
impl Storable for TalentToApplicationData {
    // const BOUND: Bound = Bound::Bounded { max_size: 640, is_fixed_size: false };
    const BOUND: Bound = Unbounded;

    fn to_bytes(&self) -> Cow<[u8]> {
        let serialized =
            serde_cbor::to_vec(self).expect("Failed to serialize TalentToApplicationData");
        Cow::Owned(serialized)
    }

    fn from_bytes(bytes: Cow<[u8]>) -> Self {
        serde_cbor::from_slice(&bytes).expect("Failed to deserialize TalentToApplicationData")
    }
}

#[derive(Clone, Debug, Serialize, Deserialize, CandidType, PartialEq)]
pub struct Otp {
    pub otp: String,
    pub user_id: String,
}

// Implement the Storable trait for TalentToApplicationData
impl Storable for Otp {
    // const BOUND: Bound = Bound::Bounded { max_size: 640, is_fixed_size: false };
    const BOUND: Bound = Unbounded;

    fn to_bytes(&self) -> Cow<[u8]> {
        let serialized = serde_cbor::to_vec(self).expect("Failed to serialize Otp");
        Cow::Owned(serialized)
    }

    fn from_bytes(bytes: Cow<[u8]>) -> Self {
        serde_cbor::from_slice(&bytes).expect("Failed to deserialize Otp")
    }
}

#[derive(Clone, Debug, Serialize, Deserialize, CandidType, PartialEq)]
pub struct Chat {
    pub id: String,
    pub user1: String,
    pub user2: String,
}

// Implement the Storable trait for TalentToApplicationData
impl Storable for Chat {
    // const BOUND: Bound = Bound::Bounded { max_size: 640, is_fixed_size: false };
    const BOUND: Bound = Unbounded;

    fn to_bytes(&self) -> Cow<[u8]> {
        let serialized = serde_cbor::to_vec(self).expect("Failed to serialize chat");
        Cow::Owned(serialized)
    }

    fn from_bytes(bytes: Cow<[u8]>) -> Self {
        serde_cbor::from_slice(&bytes).expect("Failed to deserialize chat")
    }
}

#[derive(Clone, Debug, Serialize, Deserialize, CandidType, PartialEq)]
pub struct MessageList {
    pub chat_id: String,
    pub messages: Vec<Message>,
}

// Implement the Storable trait for TalentToApplicationData
impl Storable for MessageList {
    // const BOUND: Bound = Bound::Bounded { max_size: 640, is_fixed_size: false };
    const BOUND: Bound = Unbounded;

    fn to_bytes(&self) -> Cow<[u8]> {
        let serialized = serde_cbor::to_vec(self).expect("Failed to serialize MessageList");
        Cow::Owned(serialized)
    }

    fn from_bytes(bytes: Cow<[u8]>) -> Self {
        serde_cbor::from_slice(&bytes).expect("Failed to deserialize MessageList")
    }
}

// asset canister implementation
#[derive(CandidType, Deserialize, Serialize, Clone)]
pub struct ImageIdWrapper {
    pub image_id: String,
}
impl Storable for ImageIdWrapper {
    const BOUND: Bound = Unbounded;

    fn to_bytes(&self) -> Cow<[u8]> {
        let serialized = serde_cbor::to_vec(self).expect("Failed to serialize IMAGEID");
        Cow::Owned(serialized)
    }

    fn from_bytes(bytes: Cow<[u8]>) -> Self {
        serde_cbor::from_slice(&bytes).expect("Failed to deserialize IMAGEID")
    }
}

// ic oss structs

#[derive(CandidType, Clone, Deserialize, Serialize)]
pub struct AclEntry {
    pub owner: Principal,
    pub readers: BTreeSet<Principal>,
}

impl Storable for AclEntry {
    const BOUND: Bound = Bound::Unbounded;
    fn to_bytes(&self) -> Cow<[u8]> {
        let mut buf = vec![];
        into_writer(self, &mut buf).expect("encode AclEntry");
        Cow::Owned(buf)
    }
    fn from_bytes(bytes: Cow<'_, [u8]>) -> Self {
        from_reader(&bytes[..]).expect("decode AclEntry")
    }
}

#[derive(CandidType, Clone, Default, Deserialize, Serialize)]
pub struct AppState {
    pub default_visibility: u8, // 0=private, 1=public
}

impl Storable for AppState {
    const BOUND: Bound = Bound::Unbounded;
    fn to_bytes(&self) -> Cow<[u8]> {
        let mut buf = vec![];
        into_writer(self, &mut buf).expect("encode AppState");
        Cow::Owned(buf)
    }
    fn from_bytes(bytes: Cow<'_, [u8]>) -> Self {
        from_reader(&bytes[..]).expect("decode AppState")
    }
}
#[query]
pub fn get_resume(file_id: FileId) -> Result<Vec<u8>, String> {
    let _entry = guard_owner_or_reader(file_id.clone())?;
    fs::get_full_chunks(file_id.0)
}

#[pre_upgrade]
fn pre_upgrade() {
    fs::save();
}

#[post_upgrade]
fn post_upgrade() {
    init_rand();
    fs::load();
}

#[init]
fn init() {
    init_rand();
    fs::set_visibility(1);
}

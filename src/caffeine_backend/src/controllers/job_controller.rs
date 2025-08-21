use candid::Principal;
use ic_cdk::{api::msg_caller, query, update};

use crate::state::{Company, CompanyJobData, Job, COMPANY_MAP, COMPANY_TO_JOB_MAP, JOB_MAP};

#[update]
pub fn create_job(job:Job)->Result<CompanyJobData,String>{
    let company=COMPANY_MAP.with(|map| map.borrow().get(&msg_caller()));
    let mut company_val:Company;

    match company{
        Some(val)=>company_val=val,
        None=>return Err("Not registered as a company".to_string())
    }

    let company_data=COMPANY_TO_JOB_MAP.with(|map| map.borrow().get(&msg_caller()));
    let mut comp_list:CompanyJobData;

    match company_data{
        Some(val)=>comp_list=val,
        None=>comp_list=CompanyJobData{
            jobs:vec![]
        }
    }

    let new_id=format!("{}_{}",Principal::to_text(&msg_caller()),company_val.job_count.clone());

    company_val.job_count+=1;
    comp_list.jobs.push(new_id.clone());
    
    let new_job:Job=Job {
        job_id: new_id,
        comp_id: msg_caller(), 
        pos_title: job.pos_title, 
        exp_req: job.exp_req, 
        location: job.location, 
        work_hrs: job.work_hrs, 
        skills: job.skills, 
        salary: job.salary, 
        category: job.category, 
        desc: job.desc, 
        key_resp: job.key_resp, 
        opt_req: job.opt_req, 
        add_benefits: job.add_benefits, 
        is_remote: job.is_remote, 
        open: job.open, 
        valid_time:job.valid_time,
        app_count: 0
    };

    COMPANY_MAP.with(|map| map.borrow_mut().insert(msg_caller(),company_val));
    COMPANY_TO_JOB_MAP.with(|map| map.borrow_mut().insert(msg_caller(),comp_list.clone()));
    JOB_MAP.with(|map| map.borrow_mut().insert(new_job.job_id.clone(),new_job));

    return Ok(comp_list.clone());
}

#[update]
pub fn update_job(mut job_data:Job)->Result<Job,String>{
    let job=JOB_MAP.with(|map| map.borrow().get(&job_data.job_id.clone()));
    let prev_job:Job;

    match job{
        Some(val)=>prev_job=val,
        None=> return Err("Sorry no job found with this id".to_string())
    }

    job_data.comp_id=prev_job.comp_id;
    job_data.app_count=prev_job.app_count;

    JOB_MAP.with(|map| map.borrow_mut().insert(job_data.job_id.clone(),job_data.clone()));
    return Ok(job_data);

}

#[query]
pub fn get_job(job_id:String)->Result<Job,String>{
    let job=JOB_MAP.with(|map| map.borrow().get(&job_id));
    
    match job{
        Some(val)=>return Ok(val),
        None=>return Err("Cannot find job with this id".to_string())
    }
}

#[query]
pub fn get_company_jobs(comp_id:Principal)->Result<Vec<Job>,String>{
    let jobs:Option<CompanyJobData>=COMPANY_TO_JOB_MAP.with(|map| map.borrow().get(&comp_id));
    let job_ids:Vec<String>;

    match jobs{
        Some(val)=>job_ids=val.jobs,
        None=>return Ok(vec![])
    }

    let mut job_list=vec![];
    let mut count=0;

    loop{
        if count>=job_ids.len(){
            break
        }
        let fetched_job=JOB_MAP.with(|map| map.borrow().get(&job_ids[count]));
        match fetched_job {
            Some(val)=>job_list.push(val),
            None=>{}
        }
        count+=1;
    }
    return Ok(job_list);
}

#[query]
fn search_jobs(substring: String, page: u32) -> Vec<Job> {
    let mut results = Vec::new();
    JOB_MAP.with(|jobs| {
        for job in jobs.borrow().values() {
            if (job.pos_title.to_lowercase().contains(&substring.to_lowercase()) || job.category.to_lowercase().contains(&substring.to_lowercase())) && job.open {
                results.push(job.clone());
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
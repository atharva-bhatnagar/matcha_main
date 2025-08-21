use ic_cdk::{caller, query, update};
use crate::{controllers::share_resume, state::{Application, Job, JobToApplicationData, Talent, TalentToApplicationData}, APPLICATION_MAP, JOB_MAP, JOB_TO_APPLICATION_MAP, TALENT_MAP, TALENT_TO_APPLICATION_MAP};

#[update]
pub fn apply_to_job(job_id:String,date:String)->Result<String,String>{
    let prev_job=JOB_MAP.with(|map| map.borrow().get(&job_id));
    let mut job:Job;

    

    match prev_job{
        Some(val)=>job=val,
        None=>return Err("No job with this id found".to_string())
    }

    let talent=TALENT_MAP.with(|map| map.borrow().get(&caller()));
    let talent_val:Talent;

    match talent{
        Some(val)=>{
            talent_val=val;
        },
        None=>{
            return Err("PLease register as a talent first".to_string());
        }
    }

    let prev_job_applications=JOB_TO_APPLICATION_MAP.with(|map| map.borrow().get(&job_id));
    let mut job_applications:JobToApplicationData;

    match prev_job_applications{
        Some(val)=>job_applications=val,
        None=>job_applications=JobToApplicationData{applications:vec![]}
    }

    let prev_talent_applications=TALENT_TO_APPLICATION_MAP.with(|map| map.borrow().get(&caller()));
    let mut talent_applications:TalentToApplicationData;

    match prev_talent_applications{
        Some(val)=>talent_applications=val,
        None=>talent_applications=TalentToApplicationData{applications:vec![]}
    }

    match talent_val.resume{
        Some(val)=>{
            let res=share_resume(val, job.comp_id.clone());
            match res{
                _ok=>{},
                Err(val)=>{
                    return Err(format!("Error sharing resume :  {val}"))
                }
            }
        },
        None=>{
            return Err("PLease upload your resume in order to apply to a job".to_string());
        }
    }

    let new_id=format!("{}_{}",job_id.clone(),job.app_count.clone());

    let new_application:Application=Application { 
        job_id: job_id.clone(), 
        talent_id: caller(), 
        status: "Pending".to_string(), 
        app_id: new_id.clone(), 
        comp_id: job.comp_id.clone(), 
        applied_on: date 
    };

    talent_applications.applications.push(new_id.clone());
    job_applications.applications.push(new_id.clone());
    job.app_count+=1;


    JOB_MAP.with(|map| map.borrow_mut().insert(job_id.clone(),job));
    JOB_TO_APPLICATION_MAP.with(|map| map.borrow_mut().insert(job_id,job_applications));
    TALENT_TO_APPLICATION_MAP.with(|map| map.borrow_mut().insert(caller(),talent_applications));
    APPLICATION_MAP.with(|map| map.borrow_mut().insert(new_id,new_application));

    return Ok("Application submitted for this job".to_string());
}

#[update]
pub fn hire_applicant(app_id:String)->Result<String,String>{
    let application=APPLICATION_MAP.with(|map| map.borrow().get(&app_id));
    let mut application_val:Application;

    match application{
        Some(val)=>application_val=val,
        None=>return Err("Invalid application ID".to_string())
    }

    let job=JOB_MAP.with(|map| map.borrow().get(&application_val.job_id.clone()));
    let  mut job_val:Job;

    match job{
        Some(val)=>job_val=val,
        None=>return Err("No such job with this Id".to_string())
    }

    job_val.open=false;
    application_val.status="Hired".to_string();

    JOB_MAP.with(|map| map.borrow_mut().insert(job_val.job_id.clone(),job_val));
    APPLICATION_MAP.with(|map| map.borrow_mut().insert(app_id,application_val));

    return Ok("Application accepted for this job".to_string());
}

#[update]
pub fn reject_applicant(app_id:String)->Result<String,String>{
    let application=APPLICATION_MAP.with(|map| map.borrow().get(&app_id));
    let mut application_val:Application;

    match application{
        Some(val)=>application_val=val,
        None=>return Err("Invalid application ID".to_string())
    }

    let job=JOB_MAP.with(|map| map.borrow().get(&application_val.job_id.clone()));
    let job_val:Job;

    match job{
        Some(val)=>job_val=val,
        None=>return Err("No such job with this Id".to_string())
    }

    application_val.status="Rejected".to_string();

    APPLICATION_MAP.with(|map| map.borrow_mut().insert(app_id,application_val));

    return Ok("Application rejected for this job".to_string());
}

#[query]
pub fn get_application(app_id:String)->Result<Application,String>{
    let application=APPLICATION_MAP.with(|map| map.borrow().get(&app_id));
    
    match application{
        Some(val)=>return Ok(val),
        None=>return Err("Invalid application id".to_string())
    }
}

#[query]
pub fn get_applications_by_talent()->Result<Vec<String>,String>{
    let applications:Option<TalentToApplicationData>=TALENT_TO_APPLICATION_MAP.with(|map| map.borrow().get(&caller()));
    // let app_ids:Vec<String>;

    match applications{
        Some(val)=>return Ok(val.applications),
        None=>return Ok(vec![])
    }

    // let mut app_list=vec![];
    // let mut count=0;

    // loop{
    //     if count>=app_ids.len(){
    //         break
    //     }
    //     let fetched_application=APPLICATION_MAP.with(|map| map.borrow().get(&app_ids[count]));
    //     match fetched_application {
    //         Some(val)=>app_list.push(val),
    //         None=>{}
    //     }
    //     count+=1;
    // }
    // return Ok(app_list);
}

#[query]
pub fn get_applications_on_job(job_id:String)->Result<Vec<String>,String>{
    let applications:Option<JobToApplicationData>=JOB_TO_APPLICATION_MAP.with(|map| map.borrow().get(&job_id));
    // let app_ids:Vec<String>;

    match applications{
        Some(val)=>return Ok(val.applications),
        None=>return Ok(vec![])
    }

    // let mut app_list=vec![];
    // let mut count=0;

    // loop{
    //     if count>=app_ids.len(){
    //         break
    //     }
    //     let fetched_application=APPLICATION_MAP.with(|map| map.borrow().get(&app_ids[count]));
    //     match fetched_application {
    //         Some(val)=>{
    //             if val.status=="Rejected".to_string(){
    //                 continue
    //             };
    //             app_list.push(val)
    //         },
    //         None=>{}
    //     }
    //     count+=1;
    // }
    // return Ok(app_list);
}
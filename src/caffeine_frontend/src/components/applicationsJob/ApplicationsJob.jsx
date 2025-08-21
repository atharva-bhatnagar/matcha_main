import React, { useEffect, useState } from 'react'
import './applicationsJob.css'
import { useSelector } from 'react-redux'
import JobCard from '../reusables/JobCard/JobCard'
import TalentCard from '../reusables/talentCard/TalentCard'
import ReactModal from 'react-modal'
import ApplicationDetailModal from './ApplicationDetailModal'

const app_type=[
  "Active Applications",
  "History ( Previously Rejected )"
]

const ApplicationsJob = ({nav}) => {
    const job=useSelector(state=>state.job.value)
    const auth=useSelector(state=>state.auth.value)
    const actor=useSelector(state=>state.actor.value)
    const [applications,setApplication]=useState([])
    const [openDetail,setOpenDetail]=useState(false)
    const [rejected,setRejected]=useState([])
    const [currSec,setCurrSec]=useState(app_type[0])

    async function fetchApplications(){
        try {
          const res=await actor?.get_applications_on_job(job?.job_id)
          console.log("applications : ",res)
          if(res!=null && res?.Ok!=undefined){
            let apps=[]
            for(let i=0;i<res?.Ok?.length;i++){
              let app=await actor?.get_application(res?.Ok[i])
              if(app!=null && app.Ok!=undefined){
                apps.push(app?.Ok)
              }
            }
            let new_arr=[]
            let rej_arr=[]
            for(let i=0;i<apps?.length;i++){
              let item=apps[i]
              let talentRes=await actor?.get_talent_by_principal(item?.talent_id)
              console.log("talent res : ",talentRes)
              if(talentRes!=null && talentRes?.Ok!=undefined && item?.status!="Rejected"){
                new_arr.push({...talentRes?.Ok,app_data:item})
              }
              if(talentRes!=null && talentRes?.Ok!=undefined && item?.status=="Rejected"){
                rej_arr.push({...talentRes?.Ok,app_data:item})
              }
    
            }
            console.log("new_arr : ",new_arr,rej_arr)
            setApplication([...new_arr])
            setRejected([...rej_arr])
          }
        } catch (error) {
          console.log(error)
        }
      }

    useEffect(()=>{
        if(!auth?.loggedIn){
          nav('/')
        }
        fetchApplications()
    },[])

  return (
    <div className='apj-main'>
        <div className="apjm-card-cont">
            <JobCard item={job} nav={nav} source={"dash"}/>
        </div>
        <div className="apjm-listing-sec">
            <div className="apjm-ls-title">
                Application List
                <select  value={currSec} onChange={(e)=>setCurrSec(e.target.value)}>
                  {
                    app_type?.map((app)=>(
                      <option value={app}>
                        {app}
                      </option>
                    ))
                  }
                </select>
            </div>
            <div className="apjm-ls-hr">
                a
            </div>
            {
              currSec==app_type[0] && applications?.length>0?
              <div className="apmj-ls-list">
                  {
                      applications.map((item)=>(
                          <TalentCard fetchApp={fetchApplications} nav={nav} item={item} source={"app"}/>
                      ))
                  }
              </div>
              :
              currSec==app_type[1] && rejected?.length>0?
              <div className="apmj-ls-list">
                  {
                      rejected.map((item)=>(
                          <TalentCard fetchApp={fetchApplications} nav={nav} item={item} source={"app"}/>
                      ))
                  }
              </div>
              :
              <p className="text-xl">
                No application for this job
              </p>
            }
        </div>
        
    </div>
  )
}

export default ApplicationsJob
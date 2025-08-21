import React, { useEffect, useState } from 'react'
import './applicationListTalent.css'
import { IoIosSearch } from 'react-icons/io'
import ApplicationForTalentCard from './ApplicationForTalentCard'
import Disclaimer from '../reusables/Disclaimer/Disclaimer'
import ReactModal from 'react-modal'
import { useSelector } from 'react-redux'

const arr=[
    {
      title:"Digital Asset Operational Associate",
      company:"Quantum Leap Labs",
      location:"Canada",
      availability:"Full-time",
      work_type:"Analyst",
      salary:"4000",
      salary_period:"month",
      posted:"3 march 2025",
      applications:36,
      tags:["Team management"],
      img:"qll2.jpeg",
      status:"open"
    },
    {
      title:"Finance Manager",
      company:"BIP Quantum",
      location:"United States",
      availability:"Full-time",
      work_type:"Finance",
      salary:"100k",
      salary_period:"year",
      posted:"3 march 2025",
      applications:36,
      tags:["Team management","Finance"],
      img:"bip.jpg",
      status:"open"

    },
    {
      title:"Digital Asset Operational Associate",
      company:"Quantum Leap Labs",
      location:"Canada",
      availability:"Full-time",
      work_type:"Analyst",
      salary:"4000",
      salary_period:"month",
      posted:"3 march 2025",
      applications:36,
      tags:["Team management"],
      img:"qll2.jpeg",
      status:"open"

    },
    {
        title:"Finance Manager",
        company:"BIP Quantum",
        location:"United States",
        availability:"Full-time",
        work_type:"Finance",
        salary:"100k",
        salary_period:"year",
        posted:"3 march 2025",
        applications:36,
        tags:["Team management","Finance"],
        img:"bip.jpg",
        status:"closed"

      },
      {
        title:"Digital Asset Operational Associate",
        company:"Quantum Leap Labs",
        location:"Canada",
        availability:"Full-time",
        work_type:"Analyst",
        salary:"4000",
        salary_period:"month",
        posted:"3 march 2025",
        applications:36,
        tags:["Team management"],
        img:"qll2.jpeg",
        status:"closed"

      },
]

const tag_arr=[
    "Web3",
    "Web3 development",
    "Content writing",
    "Product Management",
    "Product Engineer",
    "Web Developer",
    "Business Development",
    "Marketing Management",
    "Finance",
    "Sales",
    "Accounts",
    "Analyst",
    "Chartered Accountant",
    "Assistant"
]

const ApplicationListTalent = ({nav}) => {
  const [openModal,setOpenModal]=useState(false)
  const [applications,setApplication]=useState([])
  const actor=useSelector(state=>state.actor.value)
  const auth=useSelector(state=>state.auth.value)
  const dis=useSelector(state=>state.dis.value)

  async function fetchApplications(){
    try {
      const res=await actor?.get_applications_by_talent()
      console.log("applications : ",res)
      if(res!=null && res?.Ok!=undefined){
        let apps=[]
        for(let i=0;i<res?.Ok?.length;i++){
          let app=await actor?.get_application(res?.Ok[i])
          console.log("app fetched from id : ",app)
          if(app!=null && app?.Ok!=undefined){
            apps.push(app?.Ok)
          }
        }
        let new_arr=[]
        for(let i=0;i<apps.length;i++){
          let item=apps[i]
          let compRes=await actor?.get_company_by_principal(item?.comp_id)
          let jobRes=await actor?.get_job(item?.job_id)
          console.log("comp job res : ",compRes,jobRes)
          if(compRes!=null && jobRes!=null && jobRes?.Ok!=undefined && compRes?.Ok!=undefined){
            new_arr.push({...item,comp_data:compRes?.Ok,job_data:jobRes?.Ok})
          }

        }
        console.log("new_arr : ",new_arr)
        setApplication([...new_arr])
      }
    } catch (error) {
      console.log(error)
    }
  }


  useEffect(()=>{
    if(!auth?.loggedIn){
      nav('/')
    }
    if(!dis){
      setOpenModal(true)
    }
    fetchApplications()
},[])

  return (
    <div className='applicationListTalent-main'>
        <div className="altm-search-sec">
            <div className="altm-ss-search-cont">
                <IoIosSearch className='altm-ss-search-icon'/>
                <input 
                    type="text" 
                    className="altm-ss-search-inp" 
                    placeholder='Search for application by job title'
                />
            </div>
        </div>
        <div className="altm-listing-sec">
            <p className="altm-ls-title">
                My Applications
            </p>
            <p className="altm-ls-text">
            {`Showing ${applications?.length>0?1:0}-${applications?.length}  of ${applications?.length} Applications`}
            </p>
            <div className="altm-ls-line">a</div>
            {
              applications?.length>0?
              <div className="altm-ls-list">
                  {
                      applications.map((item)=>(
                          <ApplicationForTalentCard nav={nav} item={item} source={"feat"}/>
                      ))
                  }
              </div>
              :
              <p className="text-xl">
                No application for this account
              </p>
            }
            
        </div>
        <ReactModal
          isOpen={openModal}
          className='modal'
          ariaHideApp={false}
          style={{ 
              overlay: { backdropFilter: 'blur(3px)' , zIndex:50, backgroundColor:'rbg(0,0,0,0%)'}, 
          }}
        >
          <Disclaimer openModal={setOpenModal}/>
        </ReactModal>
    </div>
  )
}

export default ApplicationListTalent
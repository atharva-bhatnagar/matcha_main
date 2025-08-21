import React, { useEffect, useState } from 'react'
import './jobsCompany.css'
import { IoIosSearch } from 'react-icons/io'
import JobCard from '../reusables/JobCard/JobCard'
import ReactModal from 'react-modal'
import Disclaimer from '../reusables/Disclaimer/Disclaimer'
import { useSelector } from 'react-redux'
import { Principal } from '@dfinity/principal'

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

const JobsCompany = ({nav}) => {
    const [openModal,setOpenModal]=useState(false)
    const dis=useSelector(state=>state.dis.value)
    const auth=useSelector(state=>state.auth.value)
    const actor=useSelector(state=>state.actor.value)
    const user=useSelector(state=>state.user.value)
    const [jobList,setJobList]=useState([])

    async function fetchJobs(){
      try {
        let res=await actor?.get_company_jobs(Principal.fromText(auth?.principal))
        console.log(res,res!=null && res?.Ok!=undefined)
        if(res!=null && res?.Ok!=undefined){
          let new_arr=[]
          for(let i=0;i<res?.Ok?.length;i++){
            new_arr.push({...res?.Ok[i],comp_data:user})
          }
          console.log(new_arr,"new_arr")
          setJobList(new_arr)
        }else{
          setJobList([])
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
        fetchJobs()
    },[])
  return (
    <div className='jobs-company-main'>
        <div className="jcompm-search-sec">
            <div className="jcompm-ss-search-cont">
                <IoIosSearch className='jcompm-ss-search-icon'/>
                <input 
                    type="text" 
                    className="jcompm-ss-search-inp" 
                    placeholder='Search for job title, keyword'
                />
            </div>
            
        </div>
        <div className="jcompm-listing-sec">
            <div className="jcompm-ls-titlecont">
              <p className="jcompm-ls-title">
                  Posted Jobs
              </p>
              <button className='jcompm-ls-titlebtn' onClick={()=>nav('/postJob')}>
                  Post new Job
              </button>

            </div>
            
            <div className="jcompm-ls-line">a</div>
            {
              jobList?.length>0?
              <div className="jcompm-ls-list">
                {
                    jobList.map((item)=>(
                        <JobCard 
                            nav={nav} 
                            item={item} 
                            source={"dash"}
                        />
                    ))
                }
              </div>
              :
              <p className='text-xl w-full text-center'>
                No jobs to show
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

export default JobsCompany
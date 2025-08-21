import React, { useEffect, useState } from 'react'
import './jobs.css'
import { IoIosSearch } from 'react-icons/io'
import JobCard from '../reusables/JobCard/JobCard'
import ReactModal from 'react-modal'
import Disclaimer from '../reusables/Disclaimer/Disclaimer'
import { useSelector } from 'react-redux'
import Loader from '../reusables/loader/Loader'
import { useLocation } from 'react-router-dom'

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

const jobCategories = [
  "Web Developer",
  "App Developer",
  "UI/UX Designer",
  "Data Analyst",
  "Product Manager",
  "Project Manager",
  "Blockchain Developer",
  "AI/ML Engineer",
  "Cybersecurity Specialist",
  "Frontend Developer",
  "Backend Developer",
  "DevOps Engineer",
  "Content Writer",
  "Graphic Designer",
  "Digital Marketer",
  "QA / Test Engineer",
  "Customer Support",
  "Sales Executive",
  "HR / Talent Acquisition",
  "Business Analyst"
];

const JobsMain = ({nav}) => {
    const [openModal,setOpenModal]=useState(false)
    const [loading,setLoading]=useState(false)
    const [search,setSearch]=useState("")
    const [jobs,setJobs]=useState([])
    const data=useLocation()
    let query=data.state?.query

    const actor=useSelector(state=>state.actor.value)

    async function searchJobs(str){
      try {
          setLoading(true)
          const res=await actor?.search_jobs(str,0)
          console.log(str,res)
          if(res!=null && res!=undefined){
            let new_arr=[]
            for(let i=0;i<res?.length;i++){
              let item=res[i]
              const comp_res=await actor?.get_company_by_principal(item?.comp_id)
              if(comp_res!=null && comp_res?.Ok!=undefined){
                new_arr.push({...item,comp_data:comp_res?.Ok})
              }
            }
            console.log("new_arr",new_arr)
            setJobs(new_arr)
          }
          setLoading(false)
          setSearch(str)
      } catch (error) {
          setLoading(false)
          console.log(error)
      }
  }

  const handleKeydown=(e)=>{
      const code=e.keyCode || e.which
      if(
          (code!==13 && code!==188) 
      ){
          return
      }
      searchJobs(e.target.value)
  }

  useEffect(()=>{
      if(query==undefined||query==null){
        searchJobs("")
      }else{
        searchJobs(""||query)
      }
  },[])
  return (
    <div className='jobs-main'>
        <div className="jbsm-search-sec">
            <div className="jbsm-ss-search-cont">
                <IoIosSearch className='jbsm-ss-search-icon'/>
                <input 
                    type="text" 
                    className="jbsm-ss-search-inp" 
                    placeholder='Search for job title, keyword'
                    onKeyDown={handleKeydown}
                    value={search}
                    onChange={(e)=>setSearch(e.target.value)}
                />
            </div>
            <div className="jbsm-ss-tagcont">
                {
                    jobCategories.map((tag)=>(
                        <p className="jbsm-ss-tag" onClick={()=>{
                          setSearch(tag)
                          searchJobs(tag)
                        }}>
                            {tag}
                        </p>
                    ))
                }
            </div>
        </div>
        <div className="jbsm-listing-sec">
            <p className="jbsm-ls-title">
                Job Listing
            </p>
            <p className="jbsm-ls-text">
            {`Showing ${jobs?.length>0?1:0}-${jobs?.length}  of ${jobs?.length} Active Jobs`}
            </p>
            <div className="jbsm-ls-line">a</div>
            {
              jobs?.length>0?
                <div className="jbsm-ls-list">
                    {
                        jobs.map((item)=>(
                            <JobCard nav={nav} item={item} source={"feat"}/>
                        ))
                    }
                </div>
                :
                <p className="jbsm-ls-empty">
                  No Listings to show, Try changing the search query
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
        <ReactModal
          isOpen={loading}
          className='modal'
          ariaHideApp={false}
          style={{ 
              overlay: { backdropFilter: 'blur(3px)' , zIndex:50, backgroundColor:'rbg(0,0,0,0%)'}, 
          }}
        >
          <Loader/>
        </ReactModal>
    </div>
  )
}

export default JobsMain
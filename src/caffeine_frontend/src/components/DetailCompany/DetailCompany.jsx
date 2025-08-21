import React, { useEffect, useState } from 'react'
import './companyDetail.css'
import { useSelector } from 'react-redux'
import CompanyCard from '../reusables/companyCard/CompanyCard'
import JobCard from '../reusables/JobCard/JobCard'
import { FaRegUser } from "react-icons/fa";
import { RiGroupLine } from "react-icons/ri";
import { BiBitcoin } from "react-icons/bi";
import { CiClock2 } from "react-icons/ci";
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
      company:"Quantum Leap Labs",
      location:"Canada",
      availability:"Full-time",
      work_type:"Finance",
      salary:"100k",
      salary_period:"year",
      posted:"3 march 2025",
      applications:36,
      tags:["Team management","Finance"],
      img:"qll2.jpeg",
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

]

const DetailCompany = ({nav}) => {
    const company=useSelector(state=>state.company.value)
    const actor=useSelector(state=>state.actor.value)
    const auth=useSelector(state=>state.auth.value)
    const [jobList,setJobList]=useState([])

    async function fetchJobs(){
        try {
          let res=await actor?.get_company_jobs(company?.comp_id)
          console.log(res,res!=null && res?.Ok!=undefined)
          if(res!=null && res?.Ok!=undefined){
            let new_arr=[]
            for(let i=0;i<res?.Ok?.length;i++){
              new_arr.push({...res?.Ok[i],comp_data:company})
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
        fetchJobs()
    },[])

  return (
    <div className='detail-company-main'>
        <div className="dcm-card-cont">
            <CompanyCard item={company}/>
        </div>
        <div className="dcm-profile-cont">
            <p className="dcm-pc-title">
                Profile Details
            </p>
            <div className="dcm-pc-hr">a</div>
            <div className="dcm-pc-infocont">
                <p className="dcm-pc-ic-text">
                    {company?.description?.[0]}
                {/* Established in 2018, Bitget is one of the world’s leading cryptocurrency exchanges. Currently serving more than two million users across 50 countries, Bitget accelerated its mission to promote decentralised finance in 2021 with a 600-strong workforce spanning over twenty countries. Since Bitget’s official launch in the crypto derivatives market in June 2019, the platform has become one of the largest crypto copy trading and derivatives exchanges in the world, with the latest round of financing launching the company into a multi-billion dollar valuation. */}
                </p>
                <div className="dcm-pc-ic-info">
                    <div className="dcm-pc-ic-row">
                        <FaRegUser className='dcm-pc-ic-icon'/>
                        <div className="dcm-pc-ic-text-cont">
                            <p className="dcm-pc-ic-text1">
                                Current Size
                            </p>
                            <p className="dcm-pc-ic-text2">
                                {company?.size?.[0]}
                            </p>
                        </div>
                    </div>
                    <div className="dcm-pc-ic-row">
                        <RiGroupLine className='dcm-pc-ic-icon'/>
                        <div className="dcm-pc-ic-text-cont">
                            <p className="dcm-pc-ic-text1">
                                Expected 
                            </p>
                            <p className="dcm-pc-ic-text2">
                                {company?.expected_size?.[0]}
                            </p>
                        </div>
                    </div>
                    <div className="dcm-pc-ic-row">
                        <BiBitcoin className='dcm-pc-ic-icon'/>
                        <div className="dcm-pc-ic-text-cont">
                            <p className="dcm-pc-ic-text1">
                                Payment in Crypto
                            </p>
                            <p className="dcm-pc-ic-text2">
                                Yes
                            </p>
                        </div>
                    </div>
                    <div className="dcm-pc-ic-row">
                        <CiClock2 className='dcm-pc-ic-icon'/>
                        <div className="dcm-pc-ic-text-cont">
                            <p className="dcm-pc-ic-text1">
                                Remote Working
                            </p>
                            <p className="dcm-pc-ic-text2">
                                {company?.have_remote_jobs?"Yes":"No"}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div className="dcm-jobcont">
            <p className="dcm-jc-title">
                {`Latest Jobs : ${company?.name}`}
            </p>
            <div className="dcm-jc-hr">a</div>
            {
                jobList?.length>0?
                <div className="dcm-jc-list">
                {
                    jobList.map((item)=>(
                        <JobCard  nav={nav} item={item}/>
                    ))
                }
                </div>
                :
                <p className="text-xl">
                    No open posted by the company
                </p>
            }
            
            
        </div>
    </div>
  )
}

export default DetailCompany
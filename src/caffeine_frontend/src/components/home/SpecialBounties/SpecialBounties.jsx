import React from 'react'
import './specialBounties.css'
import { PiStarFourThin } from "react-icons/pi";
import JobCard from '../../reusables/JobCard/JobCard';

const arr=[
    {
      pos_title:"Digital Asset Operational Associate",
      company:"Quantum Leap Labs",
      location:"Canada",
      work_hrs:"Full-time",
      category:"Analyst",
      salary:"$100k",
      salary_period:"month",
      posted:"3 march 2025",
      applications:36,
      skills:["Team management"],
      img:"qll2.jpeg",
      open:true,
      is_remote:true,
      app_count:1,
      
      comp_data:{
        name:"BIP Quantum",
        img:["bip.jpg"]
      }
    },
    {
      pos_title:"Digital Asset Operational Associate",
      company:"Quantum Leap Labs",
      location:"Canada",
      work_hrs:"Full-time",
      category:"Analyst",
      salary:"$100k",
      salary_period:"month",
      posted:"3 march 2025",
      applications:36,
      skills:["Team management"],
      img:"qll2.jpeg",
      open:true,
      is_remote:true,
      app_count:1,
      
      comp_data:{
        name:"BIP Quantum",
        img:["bip.jpg"]
      }
    },
    {
      pos_title:"Digital Asset Operational Associate",
      company:"Quantum Leap Labs",
      location:"Canada",
      work_hrs:"Full-time",
      category:"Analyst",
      salary:"$100k",
      salary_period:"month",
      posted:"3 march 2025",
      applications:36,
      skills:["Team management"],
      img:"qll2.jpeg",
      open:true,
      is_remote:true,
      app_count:1,
      
      comp_data:{
        name:"BIP Quantum",
        img:["bip.jpg"]
      }
    },

]

const SpecialBounties = ({nav}) => {
  return (
    <div className='h-featjob-sec'>
      <p className="h-fj-title">
      Featured Jobs
      </p>
      <div className="h-fj-jobcont">
        {
          arr.map((item)=>(
            <JobCard nav={nav} item={item} source={"display"}/>
          ))
        }
      </div>
      <button className='h-fj-btn' onClick={()=>nav('/jobs')}>
      View more
      </button>
       
    </div>
  )
}

export default SpecialBounties
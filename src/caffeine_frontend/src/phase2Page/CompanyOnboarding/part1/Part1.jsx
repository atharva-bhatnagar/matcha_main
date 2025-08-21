import React, { useMemo, useState } from 'react'
import './part1.css'
import { GiElectric } from "react-icons/gi";
import { FaArrowRightLong } from "react-icons/fa6";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";

import { LuBuilding2 } from "react-icons/lu";
import { CgWebsite } from "react-icons/cg";
import { CiGlobe } from "react-icons/ci";
import { MdOutlineGroups } from "react-icons/md";

const steps=[
  {
    name:"Company Name",
    icon:<LuBuilding2 className='cop-p1-fch-icon'/>,
    field:"name"
  },
  {
    name:"Industry",
    icon:<LuBuilding2 className='cop-p1-fch-icon'/>,
    field:"industry"
  },
  {
    name:"Website",
    icon:<CgWebsite className='cop-p1-fch-icon'/>,
    field:"website"
  },
  {
    name:"Head Count",
    icon:<MdOutlineGroups className='cop-p1-fch-icon'/>,
    field:"count"
  },
  {
    name:"Location",
    icon:<CiGlobe className='cop-p1-fch-icon'/>,
    field:"location"
  },

]

// const steps=[
//   {
//     name:"Full Name",
//     icon:<FiUser className='cop-p1-fch-icon'/>,
//     field:"name"
//   },
//   {
//     name:"Country",
//     icon:<CiLocationOn className='cop-p1-fch-icon'/>,
//     field:"country"
//   },
//   {
//     name:"City",
//     icon:<CiLocationOn className='cop-p1-fch-icon'/>,
//     field:"city"
//   },
//   {
//     name:"Short Bio",
//     icon:<MdNotes className='cop-p1-fch-icon'/>,
//     field:"bio"

//   },
//   {
//     name:"Main Professional role",
//     icon:<MdOutlineWorkOutline className='cop-p1-fch-icon'/>,
//     field:"role"

//   },
//   {
//     name:"Years of Experience",
//     icon:<MdAccessTime className='cop-p1-fch-icon'/>,
//     field:"exp"

//   },
//   {
//     name:"Key Skills",
//     icon:<IoCodeSharp className='cop-p1-fch-icon'/>,
//     field:"skills"

//   },
//   {
//     name:"Weekly Availability",
//     icon:<CiCalendar className='cop-p1-fch-icon'/>,
//     field:"availability"

//   },
//   {
//     name:"Project or Hourly Rate",
//     icon:<BiDollar className='cop-p1-fch-icon'/>,
//     field:"rate"

//   },

// ]

const headIcons=[
  {
    icon:<LuBuilding2 className='cop-p1-mc-icon'/>,
  },
  {
    icon:<LuBuilding2 className='cop-p1-mc-icon'/>,
  },
  {
    icon:<CgWebsite className='cop-p1-mc-icon'/>,
  },
  {
    icon:<MdOutlineGroups className='cop-p1-mc-icon'/>,

  },
  {
    icon:<CiGlobe className='cop-p1-mc-icon'/>,
  }
]

const locations=[
  "Select location type",
  "HQ",
  "Remote"
]

const industries = [
  "Select your industry",
  "Information Technology",
  "Finance & Banking",
  "Healthcare & Pharmaceuticals",
  "Education & E-Learning",
  "Marketing & Advertising",
  "Manufacturing & Engineering",
  "Retail & E-Commerce",
  "Media & Entertainment",
  "Consulting & Professional Services",
  "Logistics & Supply Chain"
];
const companySizes = [
  "Select Number of employees",
  "1-10 employees",
  "11-50 employees",
  "51-200 employees",
  "201-500 employees",
  "501-1000 employees",
  "1001+ employees"
];

const Part1 = ({nav,setPhase}) => {
  const [data,setData]=useState({
    name:"",
    count:"",
    location:"",
    website:"",
    industry:""
  })
  const [step,setStep]=useState({
    value:steps[0],
    index:0
  })



  return (
    <div className='company-onboard-page-p1'>
      <img src="matchaLogoBlue.png" alt="matcha" className="cop-p1-logo" />
      <div className="cop-p1-mainCont">
        <div className="cop-p1-mc-iconCont">
          {/* <CiLocationOn className='cop-p1-mc-icon'/> */}
          {
            headIcons[step.index].icon
          }
        </div>
        <p className="cop-p1-mc-title">
          Activation Phase
        </p>
        <p className="cop-p1-mc-text">
        Essential questions to activate your company profile
        </p>
        <div className="cop-p1-mc-levelCont">
          <GiElectric className='cop-p1-mc-levelIcon'/>
          <p>Hiring Ready</p>
        </div>
        <div className="cop-p1-mc-questionCont">
          <p className="cop-p1-mc-questionNo">
            {`Question ${step.index+1} of 5`}
          </p>
          <p className="cop-p1-mc-percent">
            {`${step.index==4?25:0}%`}
          </p>
        </div>
        <div className="cop-p1-mc-progressBar">
          <div className={`cop-p1-mc-progress`} style={{width:`${parseInt(((step.index+1)*100))/5}%`}}></div>
        </div>
        <div className="cop-p1-formCont">
          <div className="cop-p1-fc-header">
            {
              data?.[step.value.field].length==0?
              <div className="cop-p1-fch-iconCont">
              
                {
                  step.value.icon
                }
              </div>
              :
              <div className="cop-p1-fch-iconCont2">

              <IoMdCheckmarkCircleOutline className='cop-p1-fch-icon2'/>
              </div>
            }
            
            <p className="cop-p1-fch-title">
              {
                step.value.name
              }
            </p>
          </div>
          <div className="cop-p1-fc-inpCont">
            {
              step.index==0?
              <input 
                type="text" 
                className='cop-p1-fc-inp'
                value={data?.name}
                onChange={(e)=>{
                  setData({...data,name:e.target.value})
                }}
                placeholder="Enter your Company's name"
              />

              :
              step.index==1?
              <select
                value={data.industry}
                className="cop-p1-fc-inp"
                onChange={(e)=>{
                  if(e.target.value==industries[0]){
                    return
                  }
                  setData({...data,industry:e.target.value})
                }}
              >
                {
                  industries.map((ex)=>(
                    <option value={ex} className="cop-p1-fc-inp">{ex}</option>
                  ))
                }
             </select>
               :
              step.index==2?
              <input 
                type="text" 
                className='cop-p1-fc-inp'
                value={data?.website}
                onChange={(e)=>{
                  setData({...data,website:e.target.value})
                }}
                placeholder="Enter your website URL"
              />
              :
              step.index==3?
              <select
                value={data.count}
                className="cop-p1-fc-inp"
                onChange={(e)=>{
                  if(e.target.value==companySizes[0]){
                    return
                  }
                  setData({...data,count:e.target.value})
                }}
              >
                {
                  companySizes.map((ex)=>(
                    <option value={ex} className="cop-p1-fc-inp">{ex}</option>
                  ))
                }
             </select>
               :
               step.index==4?
              <select
                value={data.location}
                className="cop-p1-fc-inp"
                onChange={(e)=>{
                  if(e.target.value==locations[0]){
                    return
                  }
                  setData({...data,location:e.target.value})
                }}
               >
                {
                  locations.map((ex)=>(
                    <option value={ex} className="cop-p1-fc-inp">{ex}</option>
                  ))
                }
               </select>
               :
               <></>
            }
            
          </div>
          <div className="cop-p1-fc-btnCont">
            {
              step.index>0?
              <button 
                className='cop-p1-fc-prevBtn'
                onClick={()=>{
                  setStep({
                    index:step.index-1,
                    value:steps[step.index-1]
                  })
                }}
              >
                Previous
              </button>
              :
              <></>
            }
            <div 
              className={
                step.index==0?
                `cop-p1-fc-nextBtn ${data?.[step.value.field].length==0?"opacity-50 cursor-not-allowed":""}`:
                `cop-p1-fc-nextBtn2 ${data?.[step.value.field].length==0?"opacity-50 cursor-not-allowed":""}`
              } 
              onClick={()=>{
                if(data?.[step.value.field].length==0){
                  return
                }
                if(step.index<4){
                  setStep({
                    value:steps[step.index+1],
                    index:step.index+1
                  })
                }else{
                    setPhase(2)
                }
                
              }}
            >
              <p className='cop-p1-fc-nextBtn-text'>
                {
                  step.index==4?"Activate Profile":"Next"
                }
              </p>
              <FaArrowRightLong className='cop-p1-fc-nextIcon'/>
            </div>
          </div>
        </div>
        <div className="cop-p1-mc-circleCont">
          {
            steps?.map((s,index)=>(
              <div 
                className={
                  index==step.index?
                  "cop-p1-mc-circle bg-blue-royal"
                  :
                  index>step.index?
                  "cop-p1-mc-circle"
                  :
                  "cop-p1-mc-circle bg-green-500"
                }
              >

              </div>
            ))
          }
        </div>
      </div>
    </div>
  )
}

export default Part1
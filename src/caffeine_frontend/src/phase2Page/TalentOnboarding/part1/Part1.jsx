import React, { useMemo, useState } from 'react'
import './part1.css'
import { CiLocationOn } from "react-icons/ci";
import { GiElectric } from "react-icons/gi";
import { FaArrowRightLong } from "react-icons/fa6";
import { FiUser } from "react-icons/fi";
import { MdNotes } from "react-icons/md";
import { MdOutlineWorkOutline } from "react-icons/md";
import { MdAccessTime } from "react-icons/md";
import { IoCodeSharp } from "react-icons/io5";
import { CiCalendar } from "react-icons/ci";
import { BiDollar } from "react-icons/bi";
import countryList from 'react-select-country-list';
import { IoMdCheckmarkCircleOutline } from "react-icons/io";

const steps=[
  {
    name:"Full Name",
    icon:<FiUser className='top-p1-fch-icon'/>,
    field:"name"
  },
  {
    name:"Country",
    icon:<CiLocationOn className='top-p1-fch-icon'/>,
    field:"country"
  },
  {
    name:"City",
    icon:<CiLocationOn className='top-p1-fch-icon'/>,
    field:"city"
  },
  {
    name:"Short Bio",
    icon:<MdNotes className='top-p1-fch-icon'/>,
    field:"bio"

  },
  {
    name:"Main Professional role",
    icon:<MdOutlineWorkOutline className='top-p1-fch-icon'/>,
    field:"role"

  },
  {
    name:"Years of Experience",
    icon:<MdAccessTime className='top-p1-fch-icon'/>,
    field:"exp"

  },
  {
    name:"Key Skills",
    icon:<IoCodeSharp className='top-p1-fch-icon'/>,
    field:"skills"

  },
  {
    name:"Weekly Availability",
    icon:<CiCalendar className='top-p1-fch-icon'/>,
    field:"availability"

  },
  {
    name:"Project or Hourly Rate",
    icon:<BiDollar className='top-p1-fch-icon'/>,
    field:"rate"

  },

]

const headIcons=[
  {
    icon:<FiUser className='top-p1-mc-icon'/>,
  },
  {
    icon:<CiLocationOn className='top-p1-mc-icon'/>,
  },
  {
    icon:<CiLocationOn className='top-p1-mc-icon'/>,
  },
  {
    icon:<MdNotes className='top-p1-mc-icon'/>,

  },
  {
    icon:<MdOutlineWorkOutline className='top-p1-mc-icon'/>,

  },
  {
    icon:<MdAccessTime className='top-p1-mc-icon'/>,

  },
  {
    icon:<IoCodeSharp className='top-p1-mc-icon'/>,

  },
  {
    icon:<CiCalendar className='top-p1-mc-icon'/>,

  },
  {
    icon:<BiDollar className='top-p1-mc-icon'/>,

  },
]

const avail=[
  "Select Availability",
  "Less than 10 hours",
  "10 - 20 hours",
  "20 - 30 hours",
  "30 - 40 hours",
  "40+ hours",

]
const rates=[
  "Select rate",
  "$10-25/hour",
  "$25-50/hour",
  "$50-75/hour",
  "$75-100/hour",
  "$100+ hours",
  "Project Based",
  "Negotiable"
]
const exps=[
  "Select experience",
  "0-1 years",
  "2-3 years",
  "4-5 years",
  "6-10 years",
  "10+ years",
]

const roles= [
  "Select current role",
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

const Part1 = ({nav,setPhase}) => {
  const countrySelect="Select your country"
const countryOptions=useMemo(()=>countryList().getData(),[])
  const [skill,setSkill]=useState("")
  const [data,setData]=useState({
    name:"",
    country:"",
    city:"",
    bio:"",
    role:"",
    exp:"",
    availability:"",
    rate:"",
    skills:[]
  })
  const [step,setStep]=useState({
    value:steps[0],
    index:0
  })

  const handleSkillKeydown=(e)=>{
    const code=e.keyCode || e.which
    const newSkill=skill.trim()
    if(
        (code!==13 && code!==188) || skill.length===0
    ){
        return
    }
    setData({...data,skills:[...data.skills,skill]})
    setTimeout(() => {
        setSkill("")
    }, 0);
}

const deleteSkillTag=(index)=>{
    const dupTags=[...data.skills]
    dupTags.splice(index,1)
    setData({...data,skills:dupTags})
}

  return (
    <div className='talent-onboard-page-p1'>
      <img src="matchaLogoBlue.png" alt="matcha" className="top-p1-logo" />
      <div className="top-p1-mainCont">
        <div className="top-p1-mc-iconCont">
          {/* <CiLocationOn className='top-p1-mc-icon'/> */}
          {
            headIcons[step.index].icon
          }
        </div>
        <p className="top-p1-mc-title">
          Activation Phase
        </p>
        <p className="top-p1-mc-text">
        Essential questions to activate your freelancer profile
        </p>
        <div className="top-p1-mc-levelCont">
          <GiElectric className='top-p1-mc-levelIcon'/>
          <p>Landed</p>
        </div>
        <div className="top-p1-mc-questionCont">
          <p className="top-p1-mc-questionNo">
            {`Question ${step.index+1} of 9`}
          </p>
          <p className="top-p1-mc-percent">
            {`${step.index==8?25:0}%`}
          </p>
        </div>
        <div className="top-p1-mc-progressBar">
          <div className={`top-p1-mc-progress`} style={{width:`${parseInt(((step.index+1)*100))/9}%`}}></div>
        </div>
        <div className="top-p1-formCont">
          <div className="top-p1-fc-header">
            {
              data?.[step.value.field].length==0?
              <div className="top-p1-fch-iconCont">
              
                {
                  step.value.icon
                }
              </div>
              :
              <div className="top-p1-fch-iconCont2">

              <IoMdCheckmarkCircleOutline className='top-p1-fch-icon2'/>
              </div>
            }
            
            <p className="top-p1-fch-title">
              {
                step.value.name
              }
            </p>
          </div>
          <div className="top-p1-fc-inpCont">
            {
              step.index==0?
              <input 
                type="text" 
                className='top-p1-fc-inp'
                value={data?.name}
                onChange={(e)=>{
                  setData({...data,name:e.target.value})
                }}
                placeholder='Enter your full name'
              />

              :
              step.index==1?
              <select
                value={data.country}
                className="top-p1-fc-inp"
                onChange={(e)=>{
                  if(countrySelect==e.target.value){
                    return
                  }
                  setData({...data,country:e.target.value})
                }}
               >
                {
                  [countrySelect,...countryOptions].map((a)=>(
                    <option value={a.label} className="top-p1-fc-inp">{a.label}</option>
                  ))
                }
               </select>
               :
              step.index==2?
              <input 
                type="text" 
                className='top-p1-fc-inp'
                value={data?.city}
                onChange={(e)=>{
                  setData({...data,city:e.target.value})
                }}
                placeholder="Enter your city's name"

              />
              :
              step.index==3?
              <textarea
                value={data.bio}
                onChange={(e)=>{
                  setData({...data,bio:e.target.value})
                }}
                className="top-p1-fc-inp"
                rows={6}
              />
              :
              step.index==4?
              <select
                value={data.role}
                className="top-p1-fc-inp"
                onChange={(e)=>{
                  if(e.target.value==roles[0]){
                    return
                  }
                  setData({...data,role:e.target.value})
                }}
               >
                {
                  roles.map((r)=>(
                    <option value={r} className="top-p1-fc-inp">{r}</option>
                  ))
                }
               </select>
               :
               step.index==5?
              <select
                value={data.exp}
                className="top-p1-fc-inp"
                onChange={(e)=>{
                  if(e.target.value==exps[0]){
                    return
                  }
                  setData({...data,exp:e.target.value})
                }}
               >
                {
                  exps.map((ex)=>(
                    <option value={ex} className="top-p1-fc-inp">{ex}</option>
                  ))
                }
               </select>
               :
               step.index==6?
               <div className="top-p1-fc-skillCont">
                <div className="top-p1-fc-skills">
                  {
                    data?.skills?.map((sk,index)=>(
                      <div className="top-p1-fc-skillTag">
                        <p className="top-p1-fc-skillText">
                          {sk}
                        </p>
                        <p className="top-p1-fc-skillCross" onClick={()=>deleteSkillTag(index)}>
                          &times;
                        </p>
                      </div>
                    ))
                  }
                </div>
                <input 
                  type="text" 
                  className='top-p1-fc-inp'
                  value={skill}
                  onChange={(e)=>{
                    setSkill(e.target.value)
                  }}
                  placeholder="Enter a skill"
                  onKeyDown={(e)=>handleSkillKeydown(e)}
                />
               </div>
               :
               step.index==7?
              <select
                value={data.availability}
                className="top-p1-fc-inp"
                onChange={(e)=>{
                  if(e.target.value==avail[0]){
                    return
                  }
                  setData({...data,availability:e.target.value})
                }}
               >
                {
                  avail.map((a)=>(
                    <option value={a} className="top-p1-fc-inp">{a}</option>
                  ))
                }
               </select>
               :
               step.index==8?
              <select
                value={data.rate}
                className="top-p1-fc-inp"
                onChange={(e)=>{
                  if(rates[0]==e.target.value){
                    return
                  }
                  setData({...data,rate:e.target.value})
                }}
               >
                {
                  rates.map((a)=>(
                    <option value={a} className="top-p1-fc-inp">{a}</option>
                  ))
                }
               </select>
               :
               <></>
            }
            
          </div>
          <div className="top-p1-fc-btnCont">
            {
              step.index>0?
              <button 
                className='top-p1-fc-prevBtn'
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
                `top-p1-fc-nextBtn ${data?.[step.value.field].length==0?"opacity-50 cursor-not-allowed":""}`:
                `top-p1-fc-nextBtn2 ${data?.[step.value.field].length==0?"opacity-50 cursor-not-allowed":""}`
              } 
              onClick={()=>{
                if(data?.[step.value.field].length==0){
                  return
                }
                if(step.index<8){
                  setStep({
                    value:steps[step.index+1],
                    index:step.index+1
                  })
                }else{
                    setPhase(2)
                }
                
              }}
            >
              <p className='top-p1-fc-nextBtn-text'>
                {
                  step.index==8?"Activate Profile":"Next"
                }
              </p>
              <FaArrowRightLong className='top-p1-fc-nextIcon'/>
            </div>
          </div>
        </div>
        <div className="top-p1-mc-circleCont">
          {
            steps?.map((s,index)=>(
              <div 
                className={
                  index==step.index?
                  "top-p1-mc-circle bg-blue-royal"
                  :
                  index>step.index?
                  "top-p1-mc-circle"
                  :
                  "top-p1-mc-circle bg-green-500"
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
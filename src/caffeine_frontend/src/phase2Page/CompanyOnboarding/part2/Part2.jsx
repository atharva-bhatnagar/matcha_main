import React, { useState } from 'react'
import './part2.css'
import { GiElectric } from "react-icons/gi";
import { FaArrowRightLong } from "react-icons/fa6";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
// const steps=["df"]

import { MdOutlineGroups } from "react-icons/md";
import { MdOutlineWorkOutline } from "react-icons/md";
import { FaTools } from "react-icons/fa";
import { MdOutlineHandshake } from "react-icons/md";
import { FaRegClock } from "react-icons/fa";
import { GrDocumentUser } from "react-icons/gr";
import { HiOutlineBuildingOffice2 } from "react-icons/hi2";

  const steps=[
    {
      name:"Collaborations",
      text:"What types of freelancers or collaborators do you typically work with? (Designers, engineers, marketers, cross-functional, etc.)",
      icon:<MdOutlineGroups className='top-p2-fch-icon'/>,
      field:"collaborations"
    },
    {
      name:"Working Style",
      text:"What best describes your company’s working style?",
      icon:<MdOutlineWorkOutline className='top-p2-fch-icon'/>,
      field:"work_style"
    },
    {
      name:"Tools",
      text:"What tools does your team use most?",
      icon:<FaTools className='top-p2-fch-icon'/>,
      field:"tools"
    },
    {
      name:"Company Values",
      text:"What makes a successful collaboration with your team?",
      icon:<MdOutlineHandshake className='top-p2-fch-icon'/>,
      field:"values"
    },
    {
      name:"Flexibility",
      text:"Do you support async or flexible schedules?",
      icon:<FaRegClock className='top-p2-fch-icon'/>,
      field:"flexibility"
    },
    
    {
      name:"Evaluation Criteria",
      text:"How do you typically evaluate candidates or collaborators?",
      icon:<GrDocumentUser className='top-p2-fch-icon'/>,
      field:"eval"
    },
    {
      name:"Company Stage",
      text:"What stage is your company or team in?",
      icon:<HiOutlineBuildingOffice2 className='top-p2-fch-icon'/>,
      field:"stage"
    },
  
  ]
  
  const headIcons=[
    {
      icon:<MdOutlineGroups className='top-p2-mc-icon'/>,
    },
    {
      icon:<MdOutlineWorkOutline className='top-p2-mc-icon'/>,
    },
    {
      icon:<FaTools className='top-p2-mc-icon'/>,
    },
    {
      icon:<MdOutlineHandshake className='top-p2-mc-icon'/>,
  
    },
    {
      icon:<FaRegClock className='top-p2-mc-icon'/>,
  
    },
    {
      icon:<GrDocumentUser className='top-p2-mc-icon'/>,
    },
    {
      icon:<HiOutlineBuildingOffice2 className='top-p2-mc-icon'/>,
  
    }
  ]

const workStyles=[
  "Choose an option",
  "Fast and iterative",
  "Structured and process-driven",
  "Open-ended and exploratory"
]  

const flexibilities =[
  "Choose an option",
  "Yes",
  "No",
  "Depends on the role"
]

const stages = [
  "Select Stage",
  "Early stage",
  "Scaling",
  "Mature / enterprise"
]
  

const Part2 = ({nav,setPhase}) => {
  const [collab,setCollab]=useState("")
  const [tool,setTools]=useState("")

    const [data,setData]=useState({
        collaborations:[],
        work_style:"",
        tools:[],
        values:"",
        flexibility:"",
        eval:"",
        stage:""
      })
      const [step,setStep]=useState({
        value:steps[0],
        index:0
      })

      const handleCollabKeydown=(e)=>{
        const code=e.keyCode || e.which
        const newSkill=collab.trim()
        if(
            (code!==13 && code!==188) || collab.length===0
        ){
            return
        }
        setData({...data,collaborations:[...data.collaborations,collab]})
        setTimeout(() => {
            setCollab("")
        }, 0);
    }
    
    const deleteCollabTag=(index)=>{
        const dupTags=[...data.collaborations]
        dupTags.splice(index,1)
        setData({...data,collaborations:dupTags})
    }



  const handleToolKeydown=(e)=>{
    const code=e.keyCode || e.which
    const newSkill=tool.trim()
    if(
        (code!==13 && code!==188) || tool.length===0
    ){
        return
    }
    setData({...data,tools:[...data.tools,tool]})
    setTimeout(() => {
        setTools("")
    }, 0);
}

const deleteToolTag=(index)=>{
    const dupTags=[...data.tools]
    dupTags.splice(index,1)
    setData({...data,tools:dupTags})
}

  
  return (
    <div className='talent-onboard-page-p2'>
            {/* <img src="matchaLogoBlue.png" alt="matcha" className="top-p2-logo" /> */}
        <div className="top-p2-mainCont">
          <div className="top-p2-mc-iconCont">
            {
              headIcons[step.index].icon
            }
          </div>
          <p className="top-p2-mc-title">
            Deep Dive Phase
          </p>
          <p className="top-p2-mc-text">
          Clarify values, structure, and credibility
          </p>
          <div className="top-p2-mc-levelCont">
            <GiElectric className='top-p2-mc-levelIcon'/>
            <p>Trust Builder</p>
          </div>
          <div className="top-p2-progressCont">
            <div className="top-p2-pc-textCont">
              <p className="top-p2-pc-text1">
                Overall Progress
              </p>
              <p className="top-p2-pc-text2">
                {`${step.index==6?50:25}%`}
              </p>
            </div>
            <div className="top-p2-pc-progressBar">
              <div className="top-p2-pc-progress" style={{width:`${25+parseInt(((step.index+1)*75))/7}%`}}>a</div>
            </div>
            <p className="top-p2-pc-text">
              {`Section ${step.index+1} of 7 - Target : 50% completion`}
            </p>
          </div>
          <div className="top-p2-formCont">
            <div className="top-p2-fc-header">
              {
                data?.[step.value.field].length==0?
                <div className="top-p2-fch-iconCont">
                
                  {
                    step.value.icon
                  }
                </div>
                :
                <div className="top-p2-fch-iconCont2">

                <IoMdCheckmarkCircleOutline className='top-p2-fch-icon2'/>
                </div>
              }
              <div className="top-p2-fch-textCont">
                <p className="top-p2-fch-tc-title">
                  {
                    step.value.name
                  }
                </p>
                <p className="top-p2-fch-tc-text">
                  {
                    step.value.text
                  }
                </p>
              </div>
            </div>
            <div className="top-p2-fc-inpCont">
              {
                step.index==0?
                <div className="top-p2-fc-skillCont">
                  <div className="top-p2-fc-skills">
                    {
                      data?.collaborations?.map((sk,index)=>(
                        <div className="top-p2-fc-skillTag">
                          <p className="top-p2-fc-skillText">
                            {sk}
                          </p>
                          <p className="top-p2-fc-skillCross" onClick={()=>deleteCollabTag(index)}>
                            &times;
                          </p>
                        </div>
                      ))
                    }
                  </div>
                  <input 
                    type="text" 
                    className='top-p2-fc-inp'
                    value={collab}
                    onChange={(e)=>{
                      setCollab(e.target.value)
                    }}
                    placeholder="Enter your collaborations"
                    onKeyDown={(e)=>handleCollabKeydown(e)}
                  />
                </div>
                :
                step.index==1?
                <select
                value={data.work_style}
                className="top-p2-fc-inp"
                onChange={(e)=>{
                  if(e.target.value==workStyles[0]){
                    return
                  }
                  setData({...data,work_style:e.target.value})
                }}
               >
                {
                  workStyles.map((ex)=>(
                    <option value={ex} className="top-p2-fc-inp">{ex}</option>
                  ))
                }
               </select>
                :
                step.index==2?
                <div className="top-p2-fc-skillCont">
                  <div className="top-p2-fc-skills">
                    {
                      data?.tools?.map((sk,index)=>(
                        <div className="top-p2-fc-skillTag">
                          <p className="top-p2-fc-skillText">
                            {sk}
                          </p>
                          <p className="top-p2-fc-skillCross" onClick={()=>deleteToolTag(index)}>
                            &times;
                          </p>
                        </div>
                      ))
                    }
                  </div>
                  <input 
                    type="text" 
                    className='top-p2-fc-inp'
                    value={tool}
                    onChange={(e)=>{
                      setTools(e.target.value)
                    }}
                    placeholder="Enter tool"
                    onKeyDown={(e)=>handleToolKeydown(e)}
                  />
                </div>
                :
                step.index==3?
                <textarea
                  value={data.values}
                  onChange={(e)=>{
                    setData({...data,values:e.target.value})
                  }}
                  className="top-p2-fc-inp"
                  rows={6}
                />
                :
                step.index==4?
                <select
                value={data.flexibility}
                className="top-p2-fc-inp"
                onChange={(e)=>{
                  if(e.target.value==flexibilities[0]){
                    return
                  }
                  setData({...data,flexibility:e.target.value})
                }}
               >
                {
                  flexibilities.map((ex)=>(
                    <option value={ex} className="top-p2-fc-inp">{ex}</option>
                  ))
                }
               </select>
                :
                step.index==5?
                <textarea
                  value={data.eval}
                  onChange={(e)=>{
                    setData({...data,eval:e.target.value})
                  }}
                  className="top-p2-fc-inp"
                  rows={6}
                />
                :
                step.index==6?
                <select
                value={data.stage}
                className="top-p2-fc-inp"
                onChange={(e)=>{
                  if(e.target.value==stages[0]){
                    return
                  }
                  setData({...data,stage:e.target.value})
                }}
               >
                {
                  stages.map((ex)=>(
                    <option value={ex} className="top-p2-fc-inp">{ex}</option>
                  ))
                }
               </select>
                :
                <></>
              }
            </div>
            <div className="top-p2-fc-btnCont">
              {
                step.index>0?
                <button 
                  className='top-p2-fc-prevBtn'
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
                  `top-p2-fc-nextBtn ${data?.[step.value.field].length==0?"opacity-50 cursor-not-allowed":""}`:
                  `top-p2-fc-nextBtn2 ${data?.[step.value.field].length==0?"opacity-50 cursor-not-allowed":""}`
                } 
                onClick={()=>{
                  if(data?.[step.value.field].length==0){
                    return
                  }
                  if(step.index<6){
                    setStep({
                      value:steps[step.index+1],
                      index:step.index+1
                    })
                  }else{
                      setPhase(3)
                  }
                  
                }}
              >
                <p className='top-p2-fc-nextBtn-text'>
                  {
                    step.index==6?"Complete phase":"Next Section"
                  }
                </p>
                <FaArrowRightLong className='top-p2-fc-nextIcon'/>
              </div>
            </div>
          </div>
          <div className="top-p2-mc-circleCont">
          {
            steps?.map((s,index)=>(
              <div 
                className={
                  index==step.index?
                  "top-p2-mc-circle bg-blue-royal"
                  :
                  index>step.index?
                  "top-p2-mc-circle"
                  :
                  "top-p2-mc-circle bg-green-500"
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

export default Part2
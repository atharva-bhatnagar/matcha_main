import React, { useState } from 'react'
import './part2.css'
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
// const steps=["df"]

import { AiOutlineFundProjectionScreen } from "react-icons/ai";
import { FaGlobe } from "react-icons/fa";
import { FaHeadSideCough } from "react-icons/fa";
import { FaTools } from "react-icons/fa";
import { CiTextAlignLeft } from "react-icons/ci";
import { CiLocationOn } from "react-icons/ci";
import { FaUser } from "react-icons/fa";
import { IoShareSocialSharp } from "react-icons/io5";

const steps=[
    {
      name:"Interested Projects",
      text:"What kind of projects are you interested in? (AI, blockchain, gaming, etc.)",
      icon:<AiOutlineFundProjectionScreen className='top-p2-fch-icon'/>,
      field:"interests"
    },
    {
      name:"Work Mode",
      text:"What is your preferred work mode",
      icon:<FaGlobe className='top-p2-fch-icon'/>,
      field:"work_mode"
    },
    {
      name:"Language Fluency",
      text:"What languages do you speak?",
      icon:<FaHeadSideCough className='top-p2-fch-icon'/>,
      field:"languages"
    },
    {
      name:"Tools",
      text:"What tools have you used?",
      icon:<FaTools className='top-p2-fch-icon'/>,
      field:"tools"
  
    },
    {
      name:"Personal Description",
      text:"Got more to say? Extend your bio for better matches",
      icon:<CiTextAlignLeft className='top-p2-fch-icon'/>,
      field:"bio"
  
    },
    {
      name:"Timezone",
      text:"Set your Preferred timezone",
      icon:<MdOutlineWorkOutline className='top-p2-fch-icon'/>,
      field:"timezone"
  
    },
    {
      name:"Portfolios",
      text:"Add your portfolio links ",
      icon:<FaUser className='top-p2-fch-icon'/>,
      field:"portfolios"
  
    },
    {
      name:"Social Profiles",
      text:"Add your social profiles",
      icon:<IoShareSocialSharp className='top-p2-fch-icon'/>,
      field:"socials"
  
    },
  
  ]
  
  const headIcons=[
    {
      icon:<AiOutlineFundProjectionScreen className='top-p2-mc-icon'/>,
    },
    {
      icon:<FaGlobe className='top-p2-mc-icon'/>,
    },
    {
      icon:<FaHeadSideCough className='top-p2-mc-icon'/>,
    },
    {
      icon:<FaTools className='top-p2-mc-icon'/>,
  
    },
    {
      icon:<CiTextAlignLeft className='top-p2-mc-icon'/>,
  
    },
    {
      icon:<CiLocationOn className='top-p2-mc-icon'/>,
    },
    {
      icon:<FaUser className='top-p2-mc-icon'/>,
  
    },
    {
      icon:<IoShareSocialSharp className='top-p2-mc-icon'/>,
  
    },
  ]

  const person_ques=[
    {
      title:"How do you typically approach a new project?",
      why:"Why : Reveals collaboration and thinking style, helpful for team fit and matching with project types (startup vs corporate, solo vs team-heavy).",
      options:[
        "I dive in fast and iterate as I go",
        "I prefer to plan everything before starting",
        "I ask questions and seek clarity first",
        "I explore and experiment before committing"
      ]
    },
    {
      title:"When deadlines are tight, how do you handle pressure?",
      why:"Why: Highlights stress management and work style under constraints, useful for AI matching to environments.",
      options:[
        "I focus and push through solo",
        "I communicate often and manage expectations",
        "I break things down and prioritize",
        "I thrive under pressure, it energizes me"
      ]
    },
    {
      title:"What motivates you most in a project?",
      why:"Why: Shows underlying drivers, helpful for understanding freelancer preferences and aligning with company culture.",
      options:[
        "Creative freedom",
        "Clear goals and structure",
        "Learning something new",
        "Making an impact"
      ]
    },

  ]

  const popularTimezones = [
    "Select timezone",
    "Eastern Time (ET)",
    "Pacific Time (PT)",
    "Central Time (CT)",
    "Greenwich Mean Time / British Time",
    "Central European Time (CET)",
    "Japan Standard Time (JST)",
    "India Standard Time (IST)"
  ];
  const popularLanguages = [
    "Select preferred language",
    "English",
    "Spanish",
    "Mandarin Chinese",
    "Hindi",
    "French",
    "Arabic",
    "Bengali",
    "Portuguese",
    "Russian",
    "Japanese"
  ];

  const work_modes = [
    "Select work mode",
    "Remote",
    "Hybrid",
    "On - site"
  ]
  
  

const Part2 = ({nav,setPhase}) => {
  const [portfolio,setPortfolio]=useState("")
  const [social,setSocial]=useState("")
  const [language,setLanguage]=useState("")
  const [interest,setInterest]=useState("")
  const [tool,setTools]=useState("")

    const [data,setData]=useState({
        interests:[],
        work_mode:"",
        languages:[],
        tools:[],
        bio:"",
        timezone:"",
        portfolios:[],
        socials:[]
      })
      const [step,setStep]=useState({
        value:steps[0],
        index:0
      })

      const handlePortfolioKeydown=(e)=>{
        const code=e.keyCode || e.which
        const newSkill=portfolio.trim()
        if(
            (code!==13 && code!==188) || portfolio.length===0
        ){
            return
        }
        setData({...data,portfolios:[...data.portfolios,portfolio]})
        setTimeout(() => {
            setPortfolio("")
        }, 0);
    }
    
    const deletePortfolioTag=(index)=>{
        const dupTags=[...data.portfolios]
        dupTags.splice(index,1)
        setData({...data,portfolios:dupTags})
    }

    const handleInKeydown=(e)=>{
      const code=e.keyCode || e.which
      const newSkill=interest.trim()
      if(
          (code!==13 && code!==188) || interest.length===0
      ){
          return
      }
      setData({...data,interests:[...data.interests,interest]})
      setTimeout(() => {
          setInterest("")
      }, 0);
  }
  
  const deleteInTag=(index)=>{
      const dupTags=[...data.interests]
      dupTags.splice(index,1)
      setData({...data,interests:dupTags})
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

  const handleLgnKeydown=(e)=>{
    const code=e.keyCode || e.which
    const newSkill=language.trim()
    if(
        (code!==13 && code!==188) || language.length===0
    ){
        return
    }
    setData({...data,languages:[...data.languages,language]})
    setTimeout(() => {
        setLanguage("")
    }, 0);
}

const deleteLgnTag=(index)=>{
    const dupTags=[...data.languages]
    dupTags.splice(index,1)
    setData({...data,languages:dupTags})
}

    const handleSocKeydown=(e)=>{
      const code=e.keyCode || e.which
      const newSkill=social.trim()
      if(
          (code!==13 && code!==188) || social.length===0
      ){
          return
      }
      setData({...data,socials:[...data.socials,social]})
      setTimeout(() => {
          setSocial("")
      }, 0);
  }
  
  const deleteSocTag=(index)=>{
      const dupTags=[...data.socials]
      dupTags.splice(index,1)
      setData({...data,socials:dupTags})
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
          Share your skills, preferences, and proof
          </p>
          <div className="top-p2-mc-levelCont">
            <GiElectric className='top-p2-mc-levelIcon'/>
            <p>Explorer</p>
          </div>
          <div className="top-p2-progressCont">
            <div className="top-p2-pc-textCont">
              <p className="top-p2-pc-text1">
                Overall Progress
              </p>
              <p className="top-p2-pc-text2">
                {`${step.index==7?50:25}%`}
              </p>
            </div>
            <div className="top-p2-pc-progressBar">
              <div className="top-p2-pc-progress" style={{width:`${25+parseInt(((step.index+1)*75))/8}%`}}>a</div>
            </div>
            <p className="top-p2-pc-text">
              {`Section ${step.index+1} of 8 - Target : 50% completion`}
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
                      data?.interests?.map((sk,index)=>(
                        <div className="top-p2-fc-skillTag">
                          <p className="top-p2-fc-skillText">
                            {sk}
                          </p>
                          <p className="top-p2-fc-skillCross" onClick={()=>deleteInTag(index)}>
                            &times;
                          </p>
                        </div>
                      ))
                    }
                  </div>
                  <input 
                    type="text" 
                    className='top-p2-fc-inp'
                    value={interest}
                    onChange={(e)=>{
                      setInterest(e.target.value)
                    }}
                    placeholder="Enter your interest"
                    onKeyDown={(e)=>handleInKeydown(e)}
                  />
                </div>
                :
                step.index==1?
                <select
                value={data.work_mode}
                className="top-p2-fc-inp"
                onChange={(e)=>{
                  if(e.target.value==work_modes[0]){
                    return
                  }
                  setData({...data,work_mode:e.target.value})
                }}
               >
                {
                  work_modes.map((ex)=>(
                    <option value={ex} className="top-p2-fc-inp">{ex}</option>
                  ))
                }
               </select>
                :
                step.index==2?
                <div className="top-p2-fc-skillCont">
                  <div className="top-p2-fc-skills">
                    {
                      data?.languages?.map((sk,index)=>(
                        <div className="top-p2-fc-skillTag">
                          <p className="top-p2-fc-skillText">
                            {sk}
                          </p>
                          <p className="top-p2-fc-skillCross" onClick={()=>deleteLgnTag(index)}>
                            &times;
                          </p>
                        </div>
                      ))
                    }
                  </div>
                  <input 
                    type="text" 
                    className='top-p2-fc-inp'
                    value={language}
                    onChange={(e)=>{
                      setLanguage(e.target.value)
                    }}
                    placeholder="Enter language"
                    onKeyDown={(e)=>handleLgnKeydown(e)}
                  />
                </div>
                :
                step.index==3?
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
                    placeholder="Enter tool name"
                    onKeyDown={(e)=>handleToolKeydown(e)}
                  />
                </div>
                :
                step.index==4?
                <textarea
                value={data.bio}
                onChange={(e)=>{
                  setData({...data,bio:e.target.value})
                }}
                className="top-p2-fc-inp"
                rows={6}
              />
                :
                step.index==5?
                <select
                value={data.timezone}
                className="top-p2-fc-inp"
                onChange={(e)=>{
                  if(e.target.value==popularTimezones[0]){
                    return
                  }
                  setData({...data,timezone:e.target.value})
                }}
               >
                {
                  popularTimezones.map((ex)=>(
                    <option value={ex} className="top-p2-fc-inp">{ex}</option>
                  ))
                }
               </select>
                :
                step.index==6?
                <div className="top-p2-fc-skillCont">
                  <div className="top-p2-fc-skills">
                    {
                      data?.portfolios?.map((sk,index)=>(
                        <div className="top-p2-fc-skillTag">
                          <p className="top-p2-fc-skillText">
                            {sk}
                          </p>
                          <p className="top-p2-fc-skillCross" onClick={()=>deletePortfolioTag(index)}>
                            &times;
                          </p>
                        </div>
                      ))
                    }
                  </div>
                  <input 
                    type="text" 
                    className='top-p2-fc-inp'
                    value={portfolio}
                    onChange={(e)=>{
                      setPortfolio(e.target.value)
                    }}
                    placeholder="Enter portfolio link"
                    onKeyDown={(e)=>handlePortfolioKeydown(e)}
                  />
                </div>
                :
                step.index==7?
                <div className="top-p2-fc-skillCont">
                  <div className="top-p2-fc-skills">
                    {
                      data?.socials?.map((sk,index)=>(
                        <div className="top-p2-fc-skillTag">
                          <p className="top-p2-fc-skillText">
                            {sk}
                          </p>
                          <p className="top-p2-fc-skillCross" onClick={()=>deleteSocTag(index)}>
                            &times;
                          </p>
                        </div>
                      ))
                    }
                  </div>
                  <input 
                    type="text" 
                    className='top-p2-fc-inp'
                    value={social}
                    onChange={(e)=>{
                      setSocial(e.target.value)
                    }}
                    placeholder="Enter social link"
                    onKeyDown={(e)=>handleSocKeydown(e)}
                  />
                </div>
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
                  if(step.index<7){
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
                    step.index==7?"Complete phase":"Next Section"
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
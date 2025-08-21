import React, { useState } from 'react'
import './part3.css'
import { FaUserGroup } from "react-icons/fa6";
import { GiElectric } from "react-icons/gi";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { BiTrophy } from "react-icons/bi";

const tasks=[
  {
    title:"Post Jobs",
    text:"Post more than 3 jobs",
    action:"",
    btnText:"Post",
    icons:<BiTrophy className='top-p3-c-icon'/>
  },
  {
    title:"Send Invites",
    text:"Send invites to 5+ freelancers",
    action:"",
    btnText:"Invite",
    icons:<BiTrophy className='top-p3-c-icon'/>
  },
  {
    title:"Respond to talent",
    text:"Respond to 5+ candidate applications",
    action:"",
    btnText:"Respond",
    icons:<BiTrophy className='top-p3-c-icon'/>
  },
  {
    title:"Share a job",
    text:"Share a job link on social",
    action:"",
    btnText:"Share",
    icons:<BiTrophy className='top-p3-c-icon'/>
  },
  {
    title:"Share Matcha Card",
    text:"Share their Matcha Lounge card on social",
    action:"",
    btnText:"Share",
    icons:<BiTrophy className='top-p3-c-icon'/>
  },
]

const Part3 = ({nav,setPhase}) => {
  const [completed,setCompleted]=useState(0)
  const [indices,setIndices]=useState([])
  return (
    <div className='talent-onboard-page-p3'>
            {/* <img src="matchaLogoBlue.png" alt="matcha" className="top-p3-logo" /> */}
        <div className="top-p3-mainCont">
          <div className="top-p3-mc-iconCont">
            <FaUserGroup className='top-p3-mc-icon'/>
          </div>
          <p className="top-p3-mc-title">
          Interaction Phase
          </p>
          <p className="top-p3-mc-text">
          Post first job listing and engage with the talent network
          </p>
          <div className="top-p3-mc-levelCont">
            <GiElectric className='top-p3-mc-levelIcon'/>
            <p>Active Builder</p>
          </div>
          <div className="top-p3-progressCont">
            <div className="top-p3-pc-textCont">
              <p className="top-p3-pc-text1">
                Overall Progress
              </p>
              <p className="top-p3-pc-text2">
                {`${completed==5?75:50}%`}
              </p>
            </div>
            <div className="top-p3-pc-progressBar">
              <div className="top-p3-pc-progress" style={{width:`${50+parseInt(((completed)*50))/5}%`}}>a</div>
            </div>
            <p className="top-p3-pc-text">
              {`${completed} of 5 tasks completed - Target : 75% completion`}
            </p>
          </div>
          {
            tasks?.map((task,index)=>(
              <div className={indices.includes(index)?"top-p3-card border-[2px] border-green-500":"top-p3-card"} key={index}>
                <div className='top-p3-c-data'>
                  <div className={indices.includes(index)?"top-p3-c-iconCont2":"top-p3-c-iconCont"}>
                    {
                      indices.includes(index)?
                      <IoMdCheckmarkCircleOutline className='text-3xl text-green-600'/>
                      :
                      task.icons
                    }
                  </div>
                  <div className="top-p3-textCont">
                    <p className="top-p3-c-title">
                      {task.title}
                    </p>
                    <p className="top-p3-c-text">
                      {task.text}
                    </p>
                    <div className="top-p3-c-progressText">
                      <BiTrophy className='top-p3-c-progressIcon'/>
                      {`+ ${(1/5)*25}% progress`}
                    </div>
                  </div>
                </div>
                {
                  indices.includes(index)?
                  <button className="top-p3-c-btn2">
                    Completed
                  </button>
                  :
                  <button className='top-p3-c-btn' onClick={()=>{
                    setIndices([...indices,index])
                    setCompleted((completed+1))
                  }}>
                    {task.btnText}
                  </button>
                }
                
                
                  
              </div>
            ))
            
          }
          <div className="top-p3-btn" onClick={()=>{
            setPhase(4)
            document.getElementById('root').scrollIntoView({behavior:'smooth'})
          }}>
            Continue to next phase
          </div>
        </div>
    </div>
  )
}

export default Part3
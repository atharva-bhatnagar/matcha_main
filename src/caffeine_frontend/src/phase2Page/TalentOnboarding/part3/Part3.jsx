import React, { useState } from 'react'
import './part3.css'
import { FaUserGroup } from "react-icons/fa6";
import { GiElectric } from "react-icons/gi";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { BiTrophy } from "react-icons/bi";

const tasks=[
  {
    title:"Apply to a company",
    text:"Apply to your first job",
    action:"",
    btnText:"Apply Now",
    icons:<BiTrophy className='top-p3-c-icon'/>
  },
  {
    title:"Share Access Card",
    text:"Share your Matcha Lounge access card on socials",
    action:"",
    btnText:"Share Now",
    icons:<BiTrophy className='top-p3-c-icon'/>
  },
  {
    title:"Receive response",
    text:"Receive a company's response through message",
    action:"",
    btnText:"Send Messages",
    icons:<BiTrophy className='top-p3-c-icon'/>
  },
  {
    title:"Respond to Company",
    text:"Respond to company in a conversation",
    action:"",
    btnText:"Respond",
    icons:<BiTrophy className='top-p3-c-icon'/>
  },
  {
    title:"Log wins",
    text:"Log minimum 10 wins",
    action:"",
    btnText:"Log",
    icons:<BiTrophy className='top-p3-c-icon'/>
  },
  {
    title:"Follow Companies",
    text:"Follow atleast 5 companies",
    action:"",
    btnText:"Follow",
    icons:<BiTrophy className='top-p3-c-icon'/>
  },
  {
    title:"Follow Talents",
    text:"Follow 10 atleast Talents",
    action:"",
    btnText:"Follow",
    icons:<BiTrophy className='top-p3-c-icon'/>
  },
  {
    title:"Give Replies",
    text:"Make 50 comments / replies within any sub-matches",
    action:"",
    btnText:"Give Reply",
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
          Engage with the Matcha platform
          </p>
          <div className="top-p3-mc-levelCont">
            <GiElectric className='top-p3-mc-levelIcon'/>
            <p>Connector</p>
          </div>
          <div className="top-p3-progressCont">
            <div className="top-p3-pc-textCont">
              <p className="top-p3-pc-text1">
                Overall Progress
              </p>
              <p className="top-p3-pc-text2">
                {`${completed==8?75:50}%`}
              </p>
            </div>
            <div className="top-p3-pc-progressBar">
              <div className="top-p3-pc-progress" style={{width:`${50+parseInt(((completed)*50))/8}%`}}>a</div>
            </div>
            <p className="top-p3-pc-text">
              {`${completed} of 8 tasks completed - Target : 75% completion`}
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
                      {`+ ${(1/8)*25}% progress`}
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
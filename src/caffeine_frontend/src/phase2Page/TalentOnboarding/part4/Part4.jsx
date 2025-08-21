import React, { useState } from 'react'
import './part4.css'
import { FaUserGroup } from "react-icons/fa6";
import { GiElectric } from "react-icons/gi";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { BiTrophy } from "react-icons/bi";
import { LuCrown } from "react-icons/lu";

const tasks=[
  {
    title:"Share Matcha Card",
    text:"Share your Matcha card on socials again",
    action:"",
    btnText:"Share Now",
    icons:<BiTrophy className='top-p4-c-icon'/>
  },
  {
    title:"Send Invites",
    text:"Send 10 invites to talent or companies to join Matcha",
    action:"",
    btnText:"Invite Now",
    icons:<BiTrophy className='top-p4-c-icon'/>
  },
  {
    title:"Apply to jobs",
    text:"Apply to  atleast 30+ jobs",
    action:"",
    btnText:"Apply now",
    icons:<BiTrophy className='top-p4-c-icon'/>
  },
  {
    title:"Give Testimonial",
    text:"Write a Matcha testimonial",
    action:"",
    btnText:"Submit",
    icons:<BiTrophy className='top-p4-c-icon'/>
  },
  {
    title:"Log wins",
    text:"Update win log a minimum of 50 times",
    action:"",
    btnText:"Log",
    icons:<BiTrophy className='top-p4-c-icon'/>
  },
  {
    title:"Follow Companies",
    text:"Follow atleast 20 companies",
    action:"",
    btnText:"Follow",
    icons:<BiTrophy className='top-p4-c-icon'/>
  },
  {
    title:"Follow Talents",
    text:"Follow atleast 100 Talents",
    action:"",
    btnText:"Follow",
    icons:<BiTrophy className='top-p4-c-icon'/>
  },
  {
    title:"Give Replies",
    text:"Make 500 comments / replies within any sub-matches",
    action:"",
    btnText:"Give Reply",
    icons:<BiTrophy className='top-p4-c-icon'/>
  },
  {
    title:"Gain Followers",
    text:"Have at least 100 followers",
    action:"",
    btnText:"Get Followers",
    icons:<BiTrophy className='top-p4-c-icon'/>
  },
]

const Part4 = ({nav,setPhase}) => {
  const [completed,setCompleted]=useState(0)
  const [indices,setIndices]=useState([])
  return (
    <div className='talent-onboard-page-p4'>
            {/* <img src="matchaLogoBlue.png" alt="matcha" className="top-p4-logo" /> */}
        <div className="top-p4-mainCont">
          <div className="top-p4-mc-iconCont">
            <LuCrown className='top-p4-mc-icon'/>
          </div>
          <p className="top-p4-mc-title">
          Leadership Phase
          </p>
          <p className="top-p4-mc-text">
          Demonstrate credibility and earn trust
          </p>
          <div className="top-p4-mc-levelCont">
            <GiElectric className='top-p4-mc-levelIcon'/>
            <p>Matcha Legend</p>
          </div>
          <div className="top-p4-progressCont">
            <div className="top-p4-pc-textCont">
              <p className="top-p4-pc-text1">
                Overall Progress
              </p>
              <p className="top-p4-pc-text2">
                {`${completed==9?100:75}%`}
              </p>
            </div>
            <div className="top-p4-pc-progressBar">
              <div className="top-p4-pc-progress" style={{width:`${75+parseInt(((completed)*25))/9}%`}}>a</div>
            </div>
            <p className="top-p4-pc-text">
              {`${completed} of 9 tasks completed - Target : 100% completion`}
            </p>
          </div>
          {
            tasks?.map((task,index)=>(
              <div className={indices.includes(index)?"top-p4-card border-[2px] border-green-500":"top-p4-card"} key={index}>
                <div className='top-p4-c-data'>
                  <div className={indices.includes(index)?"top-p4-c-iconCont2":"top-p4-c-iconCont"}>
                    {
                      indices.includes(index)?
                      <IoMdCheckmarkCircleOutline className='text-3xl text-green-600'/>
                      :
                      task.icons
                    }
                  </div>
                  <div className="top-p4-textCont">
                    <p className="top-p4-c-title">
                      {task.title}
                    </p>
                    <p className="top-p4-c-text">
                      {task.text}
                    </p>
                    <div className="top-p4-c-progressText">
                      <BiTrophy className='top-p4-c-progressIcon'/>
                      {`+ ${parseInt((1/9)*25)}% progress`}
                    </div>
                  </div>
                </div>
                {
                  indices.includes(index)?
                  <button className="top-p4-c-btn2">
                    Completed
                  </button>
                  :
                  <button className='top-p4-c-btn' onClick={()=>{
                    setIndices([...indices,index])
                    setCompleted((completed+1))
                  }}>
                    {task.btnText}
                  </button>
                }
                
                
                  
              </div>
            ))
            
          }
          <div className="top-p4-btn" onClick={()=>setPhase(4)}>
            Back to Dashboard
          </div>
        </div>
    </div>
  )
}

export default Part4
import React from 'react'
import './benefits.css'
import { FaGift, FaStar, FaUser } from 'react-icons/fa'
import { FaBuilding, FaCrown } from 'react-icons/fa6'
import {AiFillThunderbolt} from 'react-icons/ai'
import {GoGoal} from 'react-icons/go'

const arr=[
    {
        
        title:"For Talents",
        icon:<FaUser className="web-ss-card-title-icon"  />,
        items:[
            {
                icon:<GoGoal className="web-ss-card-rowicon" />                ,
                text:"Priority access to top-tier opportunities in AI, Web3, and frontier tech"
            },
            {
                icon:<FaCrown className="web-ss-card-rowicon" />                ,
                text:"Founding Talent badge to highlight your pioneer status"
            },
            {
                icon:<FaGift className="web-ss-card-rowicon" />
                ,
                text:"Free access to Matcha Pro for 6 months — job matching, priority visibility, and direct intros"
            },
        ]
    },
    {
        title:"For Companies",
        icon:<FaBuilding className="web-ss-card-title-icon" />        ,
        items:[
            {
                icon:<AiFillThunderbolt className="web-ss-card-rowicon" />                ,
                text:"6 months of Matcha Pro for free — post unlimited roles and access curated matches"
            },
            {
                icon:<FaStar className="web-ss-card-rowicon" />                ,
                text:"Early Partner badge for your company profile to boost visibility and trust"
            },
            {
                icon:<GoGoal className="web-ss-card-rowicon" /> ,
                text:"Premium hiring tools and priority access to top talent"
            },
        ]
    }
]

const Benefits = ({openModal,userTypes,setData,data}) => {
  return (
    <div className='w-earlybenefits'>
        <div className="web-subsec">
          <div className="web-ss-datacont">
            <h2 className="web-ss-dc-title">Early Adopter Benefits            </h2>
            <p className="web-ss-dc-text">
            Join our waitlist and get exclusive access to Matcha Pro features, plus special recognition as a founding member of our community.
</p>
          </div>

          <div className="web-ss-cardcont">
            <div className="web-ss-card">
                <div className="web-ss-card-title-row">
                    {arr[0].icon}
                    <p className="web-ss-card-title">
                        {arr[0].title}
                    </p>
                </div>
                {
                    arr[0].items.map((item)=>(
                    <div className="web-ss-card-row">
                        {item.icon}
                        <p className="web-ss-card-rowtext">{item.text}</p>
                    </div>
                    ))
                    
                }
                <button className='web-ss-card-btn' onClick={()=>{
                    setData({...data,userType:userTypes[1]})
                    // openModal(true)
                  document.getElementById("feat-price").scrollIntoView({behavior:"smooth"});

                }}>
                    Apply for early access 
                </button>
            </div>
            <div className="web-ss-card">
                <div className="web-ss-card-title-row">
                    {arr[1].icon}
                    <p className="web-ss-card-title">
                        {arr[1].title}
                    </p>
                </div>
                {
                    arr[1].items.map((item)=>(
                    <div className="web-ss-card-row">
                        {item.icon}
                        <p className="web-ss-card-rowtext">{item.text}</p>
                    </div>
                    ))
                    
                }
                <button className='web-ss-card-btn' onClick={()=>{
                    setData({...data,userType:userTypes[0]})
                    // openModal(true)
                  document.getElementById("feat-price").scrollIntoView({behavior:"smooth"});

                }}>
                    Apply for early access 
                </button>
            </div>
          </div>
        </div>
    </div>
  )
}

export default Benefits
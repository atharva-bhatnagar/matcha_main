import React from 'react'
import './talentSettings.css'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/reusables/navbar/Navbar'
import Footer from '../../components/reusables/footer/Footer'
import { IoIosTrophy } from "react-icons/io";
import { useSelector } from 'react-redux'

const badges=[
    {
        title:"Landed",
        percent:"0% - 25",
        status:"Unlocked"
    },
    {
        title:"Explorer",
        percent:"25% - 49",
        status:"Unlocked"
    },
    {
        title:"Connector",
        percent:"50% - 74",
        status:"Current"
    },
    {
        title:"Matcha Legend",
        percent:"75% - 100",
        status:"Locked"
    },
]
const phases=[
    {
        name:"Activation",
        text:"Core data to activate your profile"
    },
    {
        name:"Deep Dive",
        text:"Share your skills, preferences, and proof"
    },
    {
        name:"Interaction",
        text:"Engage with the Matcha platform"
    },
    {
        name:"Leadership",
        text:"Demonstrate credibility and earn trust"
    },
]

const TalentSettings = () => {
    const nav=useNavigate()
    const user=useSelector(state=>state.user.value)
  return (
    <div className='page'>
        <Navbar nav={nav}/>
        <div className="talent-stg">
            <div className="tstg-header">
                <div className="tstg-head-iconCont">
                    <IoIosTrophy className='tstg-head-icon'/>
                </div>
                <div className="ctsg-head-textCont">
                    <p className="tstg-head-title">
                        {`Welcome Back, ${user?.fname}`}
                    </p>
                    <div className="tstg-head-badgeCont">
                        <p className="tstg-head-badge">
                        {badges[2]?.title}

                        </p>
                        Professional and Engaged
                    </div>
                    <p className="tstg-head-type">
                        Talent Profile
                    </p>
                </div>
            </div>
            <div className="tstg-sec2">
                <div className="tstg-s21" onClick={()=>{
                    window.open('http://localhost:3000/onboardTalent')
                }}>
                    <div className="tstg-s21-header">
                        <IoIosTrophy className='tstg-s21h-icon'/>
                        <p className="tstg-s21-title">
                            Profile Completion
                        </p>
                    </div>
                    <div className="tstg-s21-progressCont">
                        <div className="tstg-s21-pc-textCont">
                            <p className="tstg-s21-pc-t1">
                                Progress
                            </p>
                            <p className="tstg-s21-pc-t2">
                                55%
                            </p>
                        </div>
                        <div className="tstg-s21-pc-progressBar">
                            <div className="tstg-s21-pc-pbar">
                                a
                            </div>
                        </div>
                    </div>
                    <p className="tstg-s21-text">
                        Continue building your profile to unlock more features
                    </p>
                </div>
                <div className="tstg-s22">
                    <div className="tstg-s22-header">
                        <IoIosTrophy className='tstg-s22h-icon'/>
                        <p className="tstg-s22h-text">
                            Avatar level
                        </p>
                    </div>
                    <div className="tstg-s22-dataCont">
                        <div className="tstg-s22-iconCont">
                            <IoIosTrophy className="tstg-s22-icon"/>
                        </div>
                        <div className="tstg-s22-textCont">
                            <p className="tstg-s22-tc-title">
                            {badges[2]?.title}

                            </p>
                            <p className="tstg-s22-tc-text">
                                Professional and engaged
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="tstg-avatarProgressionCont">
                    <p className="tstg-apc-title">
                        Avatar Progression
                    </p>
                    <div className="tstg-apc-badgeList">
                        {
                            badges?.map((badge,index)=>(
                                <div className={
                                    badge?.status=="Unlocked"?"tstg-apc-badge border-green-500":
                                    badge.status=="Current"?"tstg-apc-badge border-blue-royal":
                                    "tstg-apc-badge"
                                }>
                                    <div className="tstg-apcb">
                                        <div className={
                                                    badge?.status=="Unlocked"?"tstg-apcb-iconCont bg-green-100":
                                                    badge.status=="Current"?"tstg-apcb-iconCont bg-blue-200":
                                                    "tstg-apcb-iconCont"
                                            } >
                                            <IoIosTrophy 
                                                className={
                                                    badge?.status=="Unlocked"?"tstg-apcb-icon text-green-500":
                                                    badge.status=="Current"?"tstg-apcb-icon text-blue-royal":
                                                    "tstg-apcb-icon"
                                                }
                                            />
                                        </div>
                                        <div className="tstg-apcb-textCont">
                                            <p className="tstg-apcb-tc-title">
                                                {badge.title}
                                            </p>
                                            <p className="tstg-apcb-tc-text">
                                                {badge.percent}
                                            </p>
                                        </div>
                                    </div>
                                    <p 
                                        className={
                                            badge?.status=="Unlocked"?"tstg-apc-btag text-green-800":
                                            badge.status=="Current"?"tstg-apc-btag text-blue-royal":
                                            "tstg-apc-btag"
                                        }
                                    >
                                        {badge.status}
                                    </p>
                                </div>
                            ))
                        }
                    </div>
            </div>
            <div className="tstg-phaseProgressionCont">
                <div className="tstg-ppc-title">
                    Phase Progression
                </div>
                <div className="tstg-ppc-row">
                    <div className="tstg-ppc-phase border-blue-royal">
                        <div className="tstg-ppcp">
                            <div className="tstg-ppcp-iconCont">
                                <IoIosTrophy className='tstg-ppcp-icon'/>
                            </div>
                            <div className="tstg-ppcp-textCont">
                                <p className="tstg-ppcp-title">
                                    {phases[0].name}
                                </p>
                                <p className="tstg-ppcp-text">
                                    {phases[0].text}
                                </p>
                            </div>
                            
                        </div>
                        <p className="tstg-ppc-ptag text-blue-royal">
                            Current Phase
                        </p>
                    </div>
                    <div className="tstg-ppc-phase">
                        <div className="tstg-ppcp">
                            <div className="tstg-ppcp-iconCont">
                                <IoIosTrophy className='tstg-ppcp-icon'/>
                            </div>
                            <div className="tstg-ppcp-textCont">
                                <p className="tstg-ppcp-title">
                                {phases[1].name}
                                </p>
                                <p className="tstg-ppcp-text">
                                {phases[1].text}
                                </p>
                            </div>
                            
                        </div>
                        <p className="tstg-ppc-ptag">
                            Locked
                        </p>
                    </div>
                </div>
                <div className="tstg-ppc-row">
                    <div className="tstg-ppc-phase">
                        <div className="tstg-ppcp">
                            <div className="tstg-ppcp-iconCont">
                                <IoIosTrophy className='tstg-ppcp-icon'/>
                            </div>
                            <div className="tstg-ppcp-textCont">
                                <p className="tstg-ppcp-title">
                                {phases[2].name}
                                </p>
                                <p className="tstg-ppcp-text">
                                {phases[2].text}
                                </p>
                            </div>
                            
                        </div>
                        <p className="tstg-ppc-ptag">
                            Locked
                        </p>
                    </div>
                    <div className="tstg-ppc-phase">
                        <div className="tstg-ppcp">
                            <div className="tstg-ppcp-iconCont">
                                <IoIosTrophy className='tstg-ppcp-icon'/>
                            </div>
                            <div className="tstg-ppcp-textCont">
                                <p className="tstg-ppcp-title">
                                {phases[3].name}
                                </p>
                                <p className="tstg-ppcp-text">
                                {phases[3].text}
                                </p>
                            </div>
                            
                        </div>
                        <p className="tstg-ppc-ptag">
                            Locked
                        </p>
                    </div>
                </div>
            </div>
        </div>
        <Footer nav={nav}/>
    </div>
  )
}

export default TalentSettings
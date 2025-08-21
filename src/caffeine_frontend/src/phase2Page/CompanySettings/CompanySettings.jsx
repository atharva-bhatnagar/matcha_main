import React from 'react'
import './companySettings.css'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/reusables/navbar/Navbar'
import Footer from '../../components/reusables/footer/Footer'
import { IoIosTrophy } from "react-icons/io";
import { useSelector } from 'react-redux'

const badges=[
    {
        title:"Hiring Ready",
        percent:"0% - 25",
        status:"Unlocked"
    },
    {
        title:"Trust Builder",
        percent:"25% - 49",
        status:"Unlocked"
    },
    {
        title:"Active Builder",
        percent:"50% - 74",
        status:"Current"
    },
    {
        title:"Matcha Leader",
        percent:"75% - 100",
        status:"Locked"
    },
]
const phases=[
    {
        name:"Activation",
        text:"Core company info"
    },
    {
        name:"Deep Dive",
        text:"Clarify values, structure, and credibility"
    },
    {
        name:"Interaction",
        text:"Post first job listing and engage with the talent network"
    },
    {
        name:"Leadership",
        text:"Contribute to the ecosystem"
    },
]

const CompanySettings = () => {
    const nav=useNavigate()
    const user=useSelector(state=>state.user.value)
  return (
    <div className='page'>
        <Navbar nav={nav}/>
        <div className="comp-stg">
            <div className="cstg-header">
                <div className="cstg-head-iconCont">
                    <IoIosTrophy className='cstg-head-icon'/>
                </div>
                <div className="ctsg-head-textCont">
                    <p className="cstg-head-title">
                        {`Welcome Back, ${user?.name}`}
                    </p>
                    <div className="cstg-head-badgeCont">
                        <p className="cstg-head-badge">
                            {badges[2]?.title}
                        </p>
                        Professional and Engaged
                    </div>
                    <p className="cstg-head-type">
                        Company Profile
                    </p>
                </div>
            </div>
            <div className="cstg-sec2">
                <div className="cstg-s21" onClick={()=>{
                    window.open('http://localhost:3000/onboardCompany')
                }}>
                    <div className="cstg-s21-header">
                        <IoIosTrophy className='cstg-s21h-icon'/>
                        <p className="cstg-s21-title">
                            Profile Completion
                        </p>
                    </div>
                    <div className="cstg-s21-progressCont">
                        <div className="cstg-s21-pc-textCont">
                            <p className="cstg-s21-pc-t1">
                                Progress
                            </p>
                            <p className="cstg-s21-pc-t2">
                                55%
                            </p>
                        </div>
                        <div className="cstg-s21-pc-progressBar">
                            <div className="cstg-s21-pc-pbar">
                                a
                            </div>
                        </div>
                    </div>
                    <p className="cstg-s21-text">
                        Continue building your profile to unlock more features
                    </p>
                </div>
                <div className="cstg-s22">
                    <div className="cstg-s22-header">
                        <IoIosTrophy className='cstg-s22h-icon'/>
                        <p className="cstg-s22h-text">
                            Avatar level
                        </p>
                    </div>
                    <div className="cstg-s22-dataCont">
                        <div className="cstg-s22-iconCont">
                            <IoIosTrophy className="cstg-s22-icon"/>
                        </div>
                        <div className="cstg-s22-textCont">
                            <p className="cstg-s22-tc-title">
                            {badges[2]?.title}

                            </p>
                            <p className="cstg-s22-tc-text">
                                Professional and engaged
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="cstg-avatarProgressionCont">
                    <p className="cstg-apc-title">
                        Avatar Progression
                    </p>
                    <div className="cstg-apc-badgeList">
                        {
                            badges?.map((badge,index)=>(
                                <div className={
                                    badge?.status=="Unlocked"?"cstg-apc-badge border-green-500":
                                    badge.status=="Current"?"cstg-apc-badge border-blue-royal":
                                    "cstg-apc-badge"
                                }>
                                    <div className="cstg-apcb">
                                        <div className={
                                                    badge?.status=="Unlocked"?"cstg-apcb-iconCont bg-green-100":
                                                    badge.status=="Current"?"cstg-apcb-iconCont bg-blue-200":
                                                    "cstg-apcb-iconCont"
                                            } >
                                            <IoIosTrophy 
                                                className={
                                                    badge?.status=="Unlocked"?"cstg-apcb-icon text-green-500":
                                                    badge.status=="Current"?"cstg-apcb-icon text-blue-royal":
                                                    "cstg-apcb-icon"
                                                }
                                            />
                                        </div>
                                        <div className="cstg-apcb-textCont">
                                            <p className="cstg-apcb-tc-title">
                                                {badge.title}
                                            </p>
                                            <p className="cstg-apcb-tc-text">
                                                {badge.percent}
                                            </p>
                                        </div>
                                    </div>
                                    <p 
                                        className={
                                            badge?.status=="Unlocked"?"cstg-apc-btag text-green-800":
                                            badge.status=="Current"?"cstg-apc-btag text-blue-royal":
                                            "cstg-apc-btag"
                                        }
                                    >
                                        {badge.status}
                                    </p>
                                </div>
                            ))
                        }
                    </div>
            </div>
            <div className="cstg-phaseProgressionCont">
                <div className="cstg-ppc-title">
                    Phase Progression
                </div>
                <div className="cstg-ppc-row">
                    <div className="cstg-ppc-phase border-blue-royal">
                        <div className="cstg-ppcp">
                            <div className="cstg-ppcp-iconCont">
                                <IoIosTrophy className='cstg-ppcp-icon'/>
                            </div>
                            <div className="cstg-ppcp-textCont">
                                <p className="cstg-ppcp-title">
                                    {phases[0].name}
                                </p>
                                <p className="cstg-ppcp-text">
                                    {phases[0].text}
                                </p>
                            </div>
                            
                        </div>
                        <p className="cstg-ppc-ptag text-blue-royal">
                            Current Phase
                        </p>
                    </div>
                    <div className="cstg-ppc-phase">
                        <div className="cstg-ppcp">
                            <div className="cstg-ppcp-iconCont">
                                <IoIosTrophy className='cstg-ppcp-icon'/>
                            </div>
                            <div className="cstg-ppcp-textCont">
                                <p className="cstg-ppcp-title">
                                {phases[1].name}
                                </p>
                                <p className="cstg-ppcp-text">
                                {phases[1].text}
                                </p>
                            </div>
                            
                        </div>
                        <p className="cstg-ppc-ptag">
                            Locked
                        </p>
                    </div>
                </div>
                <div className="cstg-ppc-row">
                    <div className="cstg-ppc-phase">
                        <div className="cstg-ppcp">
                            <div className="cstg-ppcp-iconCont">
                                <IoIosTrophy className='cstg-ppcp-icon'/>
                            </div>
                            <div className="cstg-ppcp-textCont">
                                <p className="cstg-ppcp-title">
                                {phases[2].name}
                                </p>
                                <p className="cstg-ppcp-text">
                                {phases[2].text}
                                </p>
                            </div>
                            
                        </div>
                        <p className="cstg-ppc-ptag">
                            Locked
                        </p>
                    </div>
                    <div className="cstg-ppc-phase">
                        <div className="cstg-ppcp">
                            <div className="cstg-ppcp-iconCont">
                                <IoIosTrophy className='cstg-ppcp-icon'/>
                            </div>
                            <div className="cstg-ppcp-textCont">
                                <p className="cstg-ppcp-title">
                                {phases[3].name}
                                </p>
                                <p className="cstg-ppcp-text">
                                {phases[3].text}
                                </p>
                            </div>
                            
                        </div>
                        <p className="cstg-ppc-ptag">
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

export default CompanySettings
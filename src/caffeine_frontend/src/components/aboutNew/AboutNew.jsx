import React from 'react'
import './aboutNew.css'
import { FaBuilding, FaSquareXTwitter } from 'react-icons/fa6'
import { FaLinkedin, FaUser } from 'react-icons/fa'
import {motion} from 'framer-motion'

const members=[
    {
        name:"Javier",
        title:"Founding Team",
        img:"javier_tm1.jpeg",
        linkedIn:"",
        twitter:""
    },
    {
        name:"Ritvick",
        title:"Founding Team",
        img:"ritvick_tm2.jpeg",
        linkedIn:"",
        twitter:""
    },
    {
        name:"Rhiannon",
        title:"Founding Team",
        img:"rhiannon_tm3.jpeg",
        linkedIn:"",
        twitter:""
    },
    {
        name:"Atharav",
        title:"Founding Team",
        img:"atharav_tm4.jpeg",
        linkedIn:"",
        twitter:""
    },
]

const AboutNew = ({nav,openConnect=()=>{},setUserType=()=>{}}) => {
  return (
    <div className='abt-new'>
        <motion.div initial={{opacity:0.2}} animate={{opacity:1}} transition={{duration:5,type:"spring"}} className="abtn-hero">
            <p className="abtn-h-title">
            The right people and the right opportunities, Matched.
            </p>
            <p className="abtn-h-text">
            Matcha is a trusted network where freelancers and companies stay visible, active, and discoverable.
            </p>
            <div className="abtn-h-btncont">
                <button className="abtn-h-btn1" onClick={()=>{
                    setUserType(2)
                    openConnect(true)
                }}>
            I'm looking for a job

                </button>
                <button className="abtn-h-btn2" onClick={()=>{
                    setUserType(1)
                    openConnect(true)
                }}>
                I want to hire
                </button>
            </div>
            <div className="abtn-h-built">
                <p className="abtn-h-builtText">
                    Built By
                </p>
                <img 
                    src="qll.png" 
                    alt="qll" 
                    className="abtn-h-builtIcon" 
                    onClick={()=>window.open('https://quantumleaplabs.ca/','blank')}
                />
            </div>
        </motion.div>
        <motion.div initial={{opacity:0.2}} animate={{opacity:1}} transition={{duration:5,type:"spring"}} className="abtn-features">
            <p className="abtn-f-title">
            What We Do

            </p>
            <p className="abtn-f-text">
            Matcha is a structured hiring platform for emerging tech.

            </p>
            <div className="abtn-f-cardCont">
                <div className="abtn-f-card">
                    <div className="abtn-f-cardIconCont">
                        <FaUser className="abtn-f-cardIcon"/>
                        <p className="abtn-f-cardTitle">
                        For Freelancers
                        </p>
                    </div>
                    <p className="abtn-f-cardText">
                    Log your experience and your recent wins, stay discoverable, and get matched with new opportunities.
                    </p>
                </div>
                <div className="abtn-f-card">
                    <div className="abtn-f-cardIconCont">
                        <FaBuilding className="abtn-f-cardIcon"/>
                        <p className="abtn-f-cardTitle">
                        For Companies
                        </p>
                    </div>
                    <p className="abtn-f-cardText">
                    Post structured listings, connect with verified talent, and receive smart matches based on real-time profiles.
                    </p>
                </div>
            </div>
            <p className="abtn-f-text2">
            We add layers of trust (PoH verification), visibility (AI + analytics), and access (Matcha Lounge + events) to create a new hiring experience. The only one you’ll ever need.

            </p>
        </motion.div>
        <motion.div initial={{opacity:0.2}} animate={{opacity:1}} transition={{duration:5,type:"spring"}} className="abtn-om-cont">
            <div className="abtn-origins">
                <p className="abtn-o-title">
                Our Origins
                </p>
                <img src="origin.png" alt="origin" className="abtn-o-img" />
                {/* <div className="abtn-o-card">
                    <img 
                        src="qll2.jpeg" 
                        alt="qll" 
                        className="abtn-o-img" 
                    />
                    <div className="abtn-o-textCont">
                        <p className="abtn-o-name">
                            Quantum Leap Labs
                        </p>
                        <p className="abtn-o-est">
                            Established 2020
                        </p>
                    </div>
                </div> */}
                <p className="abtn-o-text">
                Matcha was born out of Quantum Leap Labs, after supporting 20+ emerging tech projects and seeing the same pattern: missed opportunities, stalled momentum, and no central place to find trusted talent.

                </p>
                {/* <p className="abtn-o-text">
                We built Matcha as the solution, where talent stays visible, companies earn trust, and both sides can match faster through structured profiles and smart AI discovery.

                </p> */}

            </div>
            <div className="abtn-mission">
                <p className="abtn-m-title">
                    Our Mission
                </p>
                <img 
                    src="mission.jpg" 
                    alt="mission" 
                    className='abtn-m-img'
                />
                <p className="abtn-m-text">
                Matcha connects high-performing professionals with forward-thinking companies through dynamic profiles, smart AI tools, and a trusted hiring environment.

                </p>
            </div>
        </motion.div>
        
        <motion.div initial={{opacity:0.2}} animate={{opacity:1}} transition={{duration:5,type:"spring"}} className="abtn-vision">
            <p className="abtn-v-title">
            Vision & Values

            </p>
            <img src="values1.png" alt="values" className="abtn-v-img" />
            <p className="abtn-v-text">
            We believe the future of hiring is structured, trusted, and alive.

            </p>
            <p className="abtn-v-text">
            Profiles should reflect real time achievements. Companies should lead with clarity. And the right match shouldn’t depend on cold outreach or lucky timing, they should happen automatically.

            </p>
        </motion.div>
        <div className="abtn-team">
            <p className="abtn-t-title">
                Our Team
            </p>
            <p className="abtn-t-text">
            We’re a team of industry experts with over 15 years of combined experience in emerging tech.

            </p>
            <p className="abtn-t-text">
            We’ve seen firsthand how hard it is to connect the right people with the right opportunities, so we’re building the platform we always wished existed.

            </p>
            <div className="abtn-t-cardCont">
                {
                    members.map((member)=>(
                        <div className="abtn-t-card">
                            <img 
                                src={member.img}
                                alt="team" 
                                className="abtn-t-cardImg" 
                            />
                            <p className="abtn-t-cardText">
                                {member.name}
                            </p>
                            <p className="abtn-t-cardText2">
                                {member.title}
                            </p>
                            <div className="abtn-t-iconRow">
                                <FaLinkedin className='abtn-t-icon'/>
                                <FaSquareXTwitter className='abtn-t-icon'/>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
        <div className="abtn-call">
            <p className="abtn-c-title">
                Join Matcha
            </p>
            <p className="abtn-c-text">
            Create your Matcha account and access a smarter AI powered way to hire and get hired.
            </p>
            <p className="abtn-c-text">
            Trusted. Structured. New. 
            </p>
            <button className="abtn-c-btn" onClick={()=>{
              nav('/')
              document.getElementById('root').scrollIntoView({behavior:'smooth'})
            }}>
                Join Us
            </button>
        </div>
    </div>
  )
}

export default AboutNew
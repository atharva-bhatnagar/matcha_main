import React, { useState } from 'react'
import './hero.css'
import { IoIosStar } from "react-icons/io";
import { FaStarOfLife } from "react-icons/fa6";

const Hero = ({openModal}) => {
    const [email,setEmail]=useState()
  return (
    <div className='w-hero-main' id='w-hero-main'>
        
        <img src="matchaLogo.png" alt="matcha" className='wh-ain-logo' />
        <div className="wh-infocont">
            <p className="wh-ic-title">
            Matcha is a new way to hire and get hired. 
            </p>
            <p className="wh-ic-subtitle">
            Using smart AI features, Matcha connects top talent and companies building at the edge of tech. The right people and the right opportunities, Matched.
            </p>
            {/* <div className="wh-ic-inp-cont"> */}
                {/* <input 
                    type="email" 
                    className="wh-ic-inp" 
                    value={email} 
                    onChange={(e)=>setEmail(e.target.value)} 
                    placeholder='Enter your email'
                /> */}
                <button className="wh-ic-btn" onClick={()=>{
                  // document.getElementById('wl-joinform').scrollIntoView({behavior:"smooth"})
                  // openModal(true)
                  document.getElementById("feat-price").scrollIntoView({behavior:"smooth"});
                }} >
                  Apply for early access
                </button>
                <div className="wh-ic-text">
                  {/* 1000 more SignUps available for the waitlist */}
                  <FaStarOfLife className=' text-2xl mr-2'/>
                  Limited spots available
                </div>
                <div className="wh-ic-featcont">
                  <div className="wh-ic-feat">
                    <IoIosStar className='text-2xl text-yellow-500 mr-2'/>
                    {`Early access to \n private beta`}
                  </div>
                  <div className="wh-ic-feat">
                  <IoIosStar className='text-2xl text-yellow-500 mr-2'/>
                    {`6 months  Pro free`}
                  </div>
                  <div className="wh-ic-feat">
                  <IoIosStar className='text-2xl text-yellow-500 mr-2'/>
                    {`Early access to \n smart AI features`}
                  </div>
                </div>
                
                <div className="wh-builtby-cont">
                      <p className="wh-bbc-text">
                      Built by 
                      </p>
                      <img 
                        src="qll.png" 
                        alt="qll" 
                        className="wh-bbc-img"
                        onClick={()=>window.open('https://quantumleaplabs.ca/','blank')} 
                      />

                  </div>
            {/* </div> */}
        </div>
        

    </div>
  )
}

export default Hero
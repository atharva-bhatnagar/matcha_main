import React from 'react'
import './hero.css'
import { IoIosSearch } from "react-icons/io";
import {motion} from 'framer-motion'

const Hero = ({nav,openConnect=()=>{},setUserType=()=>{}}) => {
    const handleKeydown=(e)=>{
        const code=e.keyCode || e.which
        if(
            (code!==13 && code!==188) 
        ){
            return
        }
        nav('/jobs',{state:{query:e.target.value}})
    }
  return (
    <motion.div initial={{opacity:0.2}} animate={{opacity:1}} transition={{duration:5,type:"spring"}} className='h-hero-sec' id='matcha'>
      <div className="h-hero-infocont">
        <p className="h-hero-title">
        Matcha, a new way to hire and get hired.
        </p>
        <p className="h-hero-subtitle">
        “ Using smart AI features and a curated network of top talent and companies, Matcha connects the right people with the right opportunities, fast.  “        
        </p>
        <div className="h-hero-search-cont">
          <IoIosSearch className='h-hero-search-icon'/>
          <input 
            type="text" 
            className="h-hero-search-inp" 
            placeholder='Search for job title, keyword'
            onKeyDown={handleKeydown}
          />
        </div>
        <div className="h-hero-btn-cont">
          <button className="h-hero-btn1" onClick={()=>{
            setUserType(2)
            openConnect(true)
          }}>
            I'm looking for a job
          </button>
          <button className="h-hero-btn2" onClick={()=>{
            setUserType(1)
            openConnect(true)
          }}>
            I want to hire
          </button>
        </div>
        {/* <div className="h-hero-builtby-cont">
          <p className="h-hero-bb-text">
            Built By
          </p>
          <img src="qll.png" alt="qll" className="h-hero-qll" />
          <img src="powered_by.png" alt="icp" className="h-hero-icp" />
        </div> */}
      </div>
    </motion.div>
  )
}

export default Hero
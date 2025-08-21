import React from 'react'
import './about.css'
import { PiStarFourThin } from "react-icons/pi";


const About = () => {
  return (
    <div className='h-about-sec' id='about'>
      <div className="h-about-info">
        <p className="h-about-title">
          About
        </p>
        <p className="h-about-text">
        Matcha is the freelance support layer for the Internet Computer, connecting ecosystem projects with skilled contributors across development, design, management, marketing and more. 
        </p>
        <p className="h-about-text">
        Projects can post scoped tasks, and keep building without delay. Freelancers can browse open work, apply to what fits, and get paid per task. 

        </p>
        <p className="h-about-text">
        Matcha helps the ICP ecosystem move faster, together.
        </p>
      </div>
      <img src="ic_coin.png" alt="icp coin" className="h-about-img" />
    </div>
  )
}

export default About
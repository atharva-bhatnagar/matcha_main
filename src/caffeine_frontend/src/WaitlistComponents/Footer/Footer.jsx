import React from 'react'
import './footer.css'
import {FaDiscord,FaLinkedin, FaTwitter} from 'react-icons/fa'
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
    const year=new Date().getFullYear()
  return (
    <div className='w-footer-sec'>
        <img 
            src="matchaLogoBlue.png" 
            alt="matcha"  
            className='wfs-logo'
            onClick={()=>{
                document.getElementById("w-hero-main").scrollIntoView({behavior:"smooth"})
            }}
        />
        <div className="wfs-datacont">
            <p className="wfs-dc-copyright">
                {`@${year} Matcha. All Right Reserved`}
            </p>
            <div className="wfs-dc-icons">
                <FaDiscord className='wfs-dc-icon' onClick={()=>window.open('https://discord.gg/wBHEDr9Awh','blank')}/>
                <FaLinkedin className='wfs-dc-icon' onClick={()=>window.open('https://www.linkedin.com/company/matcha-talent/','blank')}/>
                <FaXTwitter className='wfs-dc-icon' onClick={()=>window.open('https://x.com/matchatalent_io','blank')}/>
            </div>
        </div>
    </div>
  )
}

export default Footer
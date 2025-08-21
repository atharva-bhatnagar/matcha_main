import React from 'react'
import './footer.css'
import {FaDiscord,FaLinkedin, FaTwitch, FaTwitter} from 'react-icons/fa'
import {FaXTwitter} from 'react-icons/fa6'

const Footer = ({nav=()=>{}}) => {
  return (
    <div className='footer-sec'>
      <div className="fs-right">
        <div className="fs-logocont">
          <img 
            src="matchaLogoBlue.png" 
            alt="matcha" 
            className='footer-img' 
            onClick={()=>{
              nav('/')
              document.getElementById('root').scrollIntoView({behavior:'smooth'})
            }}
          />
          <p className="fs-tagline">
          “ Using smart AI features and a curated network of top talent and companies, Matcha connects the right people with the right opportunities, fast. “
          </p>
        </div>
        <div className="fs-builtcont">
          <div className=' flex items-center'>
          <div className="fs-builttext">
            Built By
          </div>
          <img src="qll_blue.png" alt="qll" className='fs-qll' />
          </div>
          <img src="powered_by2.png" alt="icp" className='fs-icp'/>
        </div>
      </div>
      <div className="fs-left">
        <p className="fsl-title">
          Important links
        </p>
        <div className="fsl-text" onClick={()=>nav('/terms')}>
          Terms & Conditions
        </div>
        <div className="fsl-text" onClick={()=>nav('/privacyPolicy')}>
          Privacy Policy
        </div>
        <div className="fsl-text" onClick={()=>window.open('https://quantumleaplabs.substack.com/','blank')}>
          Subscribe to newsletter
        </div>
        <div className="fsl-iconcont">
          <FaDiscord className='fsl-icon' onClick={()=>window.open('https://discord.gg/wBHEDr9Awh','blank')}/>
          <FaXTwitter className='fsl-icon' onClick={()=>window.open('https://x.com/quantumleaplab','blank')}/>
          <FaLinkedin className='fsl-icon' onClick={()=>window.open('https://www.linkedin.com/company/quantum-leap-labs/','blank')}/>
        </div>
      </div>
    </div>
  )
}

export default Footer
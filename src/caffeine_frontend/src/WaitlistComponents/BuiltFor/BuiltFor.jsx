import React from 'react'
import './builtFor.css'
import { IoCodeSlashSharp } from 'react-icons/io5'
import { FaChartLine, FaPaintBrush, FaRocket } from 'react-icons/fa'
import { MdGroups } from 'react-icons/md'
import {FiEdit} from 'react-icons/fi'
import  {HiOutlineComputerDesktop} from 'react-icons/hi2'

const arr=[
    {
        icon:<IoCodeSlashSharp className='wbf-ss-cc-cardicon' />,
        title:"Developers & Engineers",
        text:"Build the future with cutting-edge tech projects"
    },
    {
        icon:<FaChartLine className='wbf-ss-cc-cardicon' />        ,
        title:"Marketers & Growth Specialists",
        text:"Drive growth for innovative startups"
    },
    {
        icon:<FaPaintBrush className='wbf-ss-cc-cardicon' />        ,
        title:"UI/UX Designers",
        text:"Create beautiful, intuitive interfaces"
    },
    {
        icon:<MdGroups className='wbf-ss-cc-cardicon' />        ,
        title:"Community Managers",
        text:"Build and nurture engaged communities"
    },
    {
        icon:<FiEdit className='wbf-ss-cc-cardicon' />        ,
        title:"Content Creators",
        text:"Tell compelling stories about innovation"
    },
    {
        icon:<HiOutlineComputerDesktop className='wbf-ss-cc-cardicon' />        ,
        title:"Researchers & CS Students",
        text:"Apply academic knowledge to real projects"
    },
    {
        icon:<FaRocket className='wbf-ss-cc-cardicon' />        ,
        title:"Founders & Startup Teams",
        text:"Find the talent you need to launch and scale"
    },
]

const BuiltFor = () => {
  return (
    <div className='w-builtfor'>
        <div className="wbf-subsec">
          <div className="wbf-ss-datacont">
            <h2 className="wbf-ss-dc-title">Built for Innovators            </h2>
            <p className="wbf-ss-dc-text">
            Whether you're a developer, designer, marketer, or founder, Matcha connects you with the right opportunities and talent in emerging tech.
            </p>
          </div>

          <div className="wbf-ss-cardcont">
            {arr.map((item, index) => (
              <div key={index} className='wbf-ss-cc-card'>
                <div className="wbf-ss-cc-card-iconcont">
                {item.icon}
                </div>
                <p className="wbf-ss-cc-cardtitle">
                    {item.title}
                </p>
                <p className="wbf-ss-cc-cardtext">
                    {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
    </div>
  )
}

export default BuiltFor
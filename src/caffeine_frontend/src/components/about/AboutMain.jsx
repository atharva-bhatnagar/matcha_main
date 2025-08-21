import React, { useState } from 'react'
import './aboutMain.css'

const matcha_about=`The Fastest Way to Connect Top Talent with Opportunities in Emerging Tech
Matcha is the most reliable platform to connect high-performing professionals — including developers, designers, marketers, business operators, content creators, community managers, researchers, and computer science students — with cutting-edge startups, companies, and projects in AI, Blockchain/Web3, Quantum Computing, and the broader tech innovation space.
Whether you're building a team or looking to be hired, Matcha is where top talent meets real opportunity.`

const team=[
  {
    name:"Javier Arroyo Ferrer",
    pos:"Founder",
    img:"javi.png",
    hidden:true,
    linked_in:'https://www.linkedin.com/in/javier-arroyo-ferrer-%E2%99%BE-94546a50/',
    desc:`
Javier Arroyo Ferrer is a Spanish economist and entrepreneur with over a decade of experience in the banking sector. He has worked in various capacities, including as a risk analyst, control and compliance officer, and in retail banking, at esteemed institutions such as Santander Bank, BBVA, Scotiabank, and Bank of Montreal.

\n\n\nTransitioning into the blockchain industry in 2021, Javier joined the Special Projects team at the DFINITY Foundation, where he has been instrumental in driving innovative initiatives forward.

\n\n\nCurrently residing in British Columbia, Canada, Javier is the Leader of ICP HUB Canada & US, one of the largest contributors to the Internet Computer ecosystem in North America. Additionally, he is the Founder and CEO of Quantum Leap Labs, the first ICP accelerator in North America, and serves as the host of the popular podcast "Let’s Talk ICP."

\n\n\nJavier's diverse expertise and leadership roles highlight his commitment to advancing the blockchain space and fostering community engagement and education around Internet`
  },
  {
    name:"Ritvick Paliwal",
    pos:"Tech Advisor",
    img:"ritvick.png",
    hidden:true,
    linked_in:'',
    desc:`Ritvick Paliwal is a seasoned technologist and entrepreneur with over a decade of experience, having worked with a diverse array of companies, from tech giants like Amazon and Microsoft to dynamic seed-stage and Series A startups. His leadership in software development has driven significant innovations, impacting billions of people worldwide.

\n\n\nIn 2017, Ritvick embarked on his journey into the world of cryptocurrency, delving into pioneering blockchain technologies such as Bitcoin, Ethereum, and the Internet Computer. Apart from just being a node provider in North America and South East Asia, Ritvick is a major contributor to the ICP protocol, providing valuable feedback and early usage that have contributed to the protocol's development. He has also played a key role in creating numerous decentralized applications (DAPPs) built on the real web3 #ICP.`
  },
  {
    name:"Rhiannon Thomas",
    pos:"Marketing Manager",
    img:"Rhiannon.png",
    hidden:true,
    linked_in:'',
    desc:`Rhiannon is an experienced marketing professional with over three years of experience in the Web3 industry. She has experience working in both small start up environments and within established Web3 organisations, such as Cointelegraph and DFINITY.\n\n\n

Her expertise spans across various marketing disciplines, including Marketing Management, Social Media Management and Community Building. Specialising in Web3, Rhiannon’s diverse experience equips her to effectively support projects in refining their strategies to achieve their marketing goals.`
  },
  {
    name:"Atharav Bhatnagar",
    pos:"Product Engineer",
    img:"Atharav.png",
    hidden:true,
    linked_in:'',
    desc:`An engineering graduate from Lovely Professional University, who loves to build smart contracts. Specialized in MERN stack development, I came across the world of web3 and ICP ecosystem and fell in love with building smart contracts. expanded my knowledge to other prominent chains like Solana, Ton and Etherium. I gained some experience in ICP ecosystem by working as a Blockchain developers. Looking for great challenges to conquer ahead`
  }
]

const AboutMain = ({nav,openConnect=()=>{},setUserType=()=>{}}) => {
  const [members,setMembers]=useState(team)

  const toggleHidden = (index) => {
    setMembers((prevItems) =>
      prevItems.map((item, i) =>
        i === index ? { ...item, hidden: !item.hidden } : item
      )
    );
  };

  return (
    <div className='abt-main'>
      <div className='abtm-hero-sec'>
      <div className="abtm-hs-infocont">
        <p className="abtm-hs-title">
        Missing a key skill? Matcha it.
        </p>
        <div className="abtm-hs-textcont">
          <p className='abtm-hs-text'>
          {matcha_about}
          </p>
          <div className="abtm-hs-btn-cont">
          <button className="abtm-hs-btn1" onClick={()=>{
            setUserType(2)
            openConnect(true)
          }}>
            I'm looking for a job
          </button>
          <button className="abtm-hs-btn2" onClick={()=>{
            setUserType(1)
            openConnect(true)
          }}>
            I want to hire
          </button>
        </div>
        </div>
      </div>
    </div>
  
      <div className="abtm-comp-sec">

      </div>
      <div className="abtm-team-sec">
          <p className="abtm-ts-title">
            Our Team
          </p>
          <div className="abtm-ts-teamcont">
              {
                members.map((member,index)=>(
                  <div className="abtm-ts-tc-card">
                    <img 
                      src={member.img} 
                      alt="member" 
                      className='abtm-ts-tc-cardImg'
                    />
                    <p className="abtm-ts-tc-name">
                      {member.name}
                    </p>
                    <p className="abtm-ts-tc-pos">
                      {member.pos}
                    </p>
                    <p className="abtm-ts-tc-desc">
                      {member.hidden?`${member.desc.substring(0,300)}...`:member.desc}
                    </p>
                    <p className="abtm-ts-tc-more" onClick={()=>toggleHidden(index)}>
                      {member.hidden?'Read More':'Read Less'}
                    </p>
                  </div>
                ))
              }
          </div>
      </div>
    </div>
  )
}

export default AboutMain
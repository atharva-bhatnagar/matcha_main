import React, { useState } from 'react'
import './features.css'
import { FaCheck, FaGift, FaStar, FaUser } from 'react-icons/fa'
import { FaBuilding, FaCircleCheck, FaCrown } from 'react-icons/fa6'
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { ImCross } from 'react-icons/im';
import { RxCross1, RxCross2 } from 'react-icons/rx';
import { FaInfoCircle } from "react-icons/fa";

const packageTypes=[
  {
      title:"Free",
      desc:"Perfect for Individuals",
      price:0
  },
  {
      title:"Pro",
      desc:"Ideal for Actively Looking",
      price:49
  }
]

const free=[
  {
      value:true,
      title:"Portfolio",
      text:"1 profile with 1 portfolio"
  },
  {
      value:true,
      title:"Apply to Jobs",
      text:"Can apply to 5 jobs max per month (Free and Pro job listings only)"
  },
  {
      value:false,
      title:"Message / Reply to Companies",
      text:"Can not direct message or reply to companies messages"
  },
  {
      value:false,
      title:"Boosted Profile in Search",
      text:"No boosts"
  },
  {
      value:false,
      title:"Verified Badge",
      text:"No badge"
  },
  {
      value:false,
      title:"Access to Certification / Courses",
      text:"No access to future certification courses."
  },
  {
      value:false,
      title:"Profile Analytics",
      text:"No profile analytics"
  },
  {
      value:false,
      title:"Access PoH",
      text:"No access to Proof of Humanity verification"
  },
]

const pro=[
  {
      value:true,
      title:"Portfolio",
      text:"1 profile with unlimited portfolios"
  },
  {
      value:true,
      title:"Apply to Jobs",
      text:"Unlimited job applications"
  },
  {
      value:true,
      title:"Message / Reply to Companies",
      text:"Direct messaging with companies you’ve applied to and replies to other companies that message you first."
  },
  {
      value:true,
      title:"Boosted Profile in Search",
      text:"Profile ranks higher in search"
  },
  {
      value:true,
      title:"Verified Badge",
      text:"Verified badge displayed"
  },
  {
      value:true,
      title:"Access to Certification / Courses",
      text:"Access to future courses and certifications"
  },
  {
      value:true,
      title:"Profile Analytics",
      text:"Profile analytics (coming soon)"
  },
  {
      value:true,
      title:"Access PoH",
      text:"Optional Proof of Humanity verification (coming soon)"
  },
]

const arr=[
  {
      
      title:"For Talents",
      text:"Discover opportunities that match your skills and ambitions in emerging tech",
      icon:<FaUser className="wft-ss-card-title-icon"  />,
      items:[
          {
            title:"Dynamic Profiles",
              text:"A profile that grows with you so your next opportunity can find you, even when you’re not actively looking.",
              hidden:true
          },
          {
            title:"Smart AI Tools",

              text:"AI tools help you stand out, get matched and find your next role.",
              hidden:true

          },
          {
            title:"Matcha Lounge",
              
              text:"Gamification elements built in, unlocking access to an exclusive community of experts when your profile’s complete.",
              hidden:true

          },
      ]
  },
  {
      title:"For Companies",
      text:"Connect with vetted professionals who understand cutting-edge technology",
      icon:<FaBuilding className="wft-ss-card-title-icon" />        ,
      items:[
          {
            title:"Active, Trusted, Talent",

              text:"Discover talent actively logging their recent wins, so you get access to the most current, capable talent in emerging tech.",
              hidden:true

          },
          {
            title:"Smart AI Tools",

              text:"Matcha surfaces relevant, qualified candidates based on your roles, fewer resumes, better matches.",
              hidden:true
          },
          {
            title:"Matcha Lounge",

              text:"Access a trusted space to connect with professionals, available once your company profile is complete.",
              hidden:true
          },
      ]
  }
]

const packageTypes2=[
  {
      title:"Free",
      desc:"Perfect for Startups / Small Businesses",
      price:0
  },
  {
      title:"Pro",
      desc:"Ideal for growing teams",
      price:29
  },
  {
      title:"Pro",
      desc:"For Large Organizations",
      price:79
  }
]
const free2=[
  {
      title:"Job Listings",
      text:"1 job listing per month, live for 2 weeks.",
      value:true
  },
  {
      title:"Applicants per Job",
      text:"Max 5 applicants can apply to job listings",
      value:true
  },
  {
      title:"Company Branding Page",
      text:"Basic info only",
      value:true
  },
  {
      title:"Message Talent",
      text:"Cannot message talent",
      value:false
  },
  {
      title:"Invite Freelancers",
      text:"Cannot invite freelancers",
      value:false
  },
  {
      title:"Verification Status",
      text:"No verification tick.",
      value:false
  },
  {
      title:"Featured Job Posting",
      text:"No featured jobs",
      value:false
  },
  {
      title:"Access PoH",
      text:"No access to Proof of Humanity verification",
      value:false
  },
  {
      title:"Analytics",
      text:"No analytics",
      value:false
  },
]

const pro2=[
  {
      title:"Job Listings",
      text:"3 active listings per month, live for 6 weeks each",
      value:true
  },
  {
      title:"Applicants per Job",
      text:"Max 10 applicants can apply to job listings",
      value:true
  },
  {
      title:"Company Branding Page",
      text:"Enhanced branding (reviews, extended about section - coming soon)",
      value:true
  },
  {
      title:"Message Talent",
      text:"Can message applicants but can not message talent that has not applied",
      value:true
  },
  {
      title:"Invite Freelancers",
      text:"Can invite freelancers to applys",
      value:true
  },
  {
      title:"Verification Status",
      text:"Silver verification tick",
      value:true
  },
  {
      title:"Featured Job Posting",
      text:"Job listings will appear in Featured section",
      value:true
  },
  {
      title:"Access PoH",
      text:"Optional Proof of Humanity verification (coming soon)",
      value:true
  },
  {
      title:"Analytics",
      text:"Basic analytics (coming soon)",
      value:true
  },
]

const premium2=[
  {
      title:"Job Listings",
      text:"Unlimited active job listings, live for 3 months each",
      value:true
  },
  {
      title:"Applicants per Job",
      text:"Unlimited number of applicants can apply to job listings",
      value:true
  },
  {
      title:"Company Branding Page",
      text:"Full custom page (reviews, logo, customizable branding - coming soon)",
      value:true
  },
  {
      title:"Message Talent",
      text:"Can message all talent anytime, even without active job listings",
      value:true
  },
  {
      title:"Invite Freelancers",
      text:"Can invite freelancers to apply",
      value:true
  },
  {
      title:"Verification Status",
      text:"Gold verification tick",
      value:true
  },
  {
      title:"Featured Job Posting",
      text:"Job listings will appear in Featured section and will recieve a boost to rank higher",
      value:true
  },
  {
      title:"Access PoH",
      text:"Optional Proof of Humanity verification (coming soon)",
      value:true
  },
  {
      title:"Analytics",
      text:"Advanced analytics (coming soon)",
      value:true
  },
]

const Features = ({userTypes,subTypes,setData,openModal,data}) => {
    const [fData,setfData]=useState(arr)
  return (
    <div className='w-features'>
        <div className="wft-subsec">
          <div className="wft-ss-datacont">
            <h2 className="wft-ss-dc-title">Our Features </h2>
            <p className="wft-ss-dc-text">
            Connect with opportunities and talent in the most innovative areas of technology. Our platform focuses on emerging tech where the future is being built today.</p>
          </div>

          <div className="wft-ss-cardcont">
            <div className={
                data?.userType==userTypes[1]?
                "wft-ss-card border-[1px] border-blue-royal"
                :
                "wft-ss-card"
              }>
                <div className="wft-ss-card-title-row">
                    {fData[0].icon}
                    <p className="wft-ss-card-title">
                        {fData[0].title}
                    </p>
                </div>
                <p className="wft-ss-card-text">
                        {fData[0].text}
                    </p>
                    {
                    fData[0].items.map((item,index)=>(
                        <>
                    <div className="wft-ss-card-row">
                        <IoMdCheckmarkCircleOutline className="wft-ss-card-rowicon"/>
                        <div className="wft-ss-card-rowtext">
                            <p>{item.title}</p>
                            <FaInfoCircle className="cursor-pointer" onClick={()=>{
                                if(index==0){
                                    setfData([{...fData[0],items:[{...fData[0].items[0],hidden:!fData[0].items[0].hidden},fData[0].items[1],fData[0].items[2]]},fData[1]])

                                }
                                if(index==1){
                                    setfData([{...fData[0],items:[fData[0].items[0],{...fData[0].items[1],hidden:!fData[0].items[1].hidden},fData[0].items[2]]},fData[1]])

                                }
                                if(index==2){
                                    setfData([{...fData[0],items:[fData[0].items[0],fData[0].items[1],{...fData[0].items[2],hidden:!fData[0].items[2].hidden}]},fData[1]])

                                }
                            }}/>
                        </div>
                        
                    </div>
                    {
                        item?.hidden?
                        <></>
                        :
                        <p className="wft-ss-card-rowtext2">
                        {item.text}
                        </p>
                    }
                    
                    </>
                    ))
                    
                }
                <button className='wft-ss-card-btn' onClick={()=>{
                  document.getElementById("feat-price").scrollIntoView({behavior:"smooth"});
                  setData({...data,userType:userTypes[1]})
                }}>
                  {"View Pricing"}
                </button>
            </div>
            <div className={
                data?.userType==userTypes[0]?
                "wft-ss-card border-[1px] border-blue-royal"
                :
                "wft-ss-card"
              }>
                <div className="wft-ss-card-title-row">
                    {fData[1].icon}
                    <p className="wft-ss-card-title">
                        {fData[1].title}
                    </p>
                </div>
                <p className="wft-ss-card-text">
                        {fData[1].text}
                    </p>
                {
                    fData[1].items.map((item,index)=>(
                        <>
                    <div className="wft-ss-card-row">
                        <IoMdCheckmarkCircleOutline className="wft-ss-card-rowicon"/>
                        <div className="wft-ss-card-rowtext">
                            <p>{item.title}</p>
                            <FaInfoCircle className="cursor-pointer" onClick={()=>{
                                if(index==0){
                                    setfData([fData[0],{...fData[1],items:[{...fData[1].items[0],hidden:!fData[1].items[0].hidden},fData[1].items[1],fData[1].items[2]]}])

                                }
                                if(index==1){
                                    setfData([fData[0],{...fData[1],items:[fData[1].items[0],{...fData[1].items[1],hidden:!fData[1].items[1].hidden},fData[1].items[2]]}])

                                }
                                if(index==2){
                                    setfData([fData[0],{...fData[1],items:[fData[1].items[0],fData[1].items[1],{...fData[1].items[2],hidden:!fData[1].items[2].hidden}]}])

                                }
                            }}/>
                        </div>
                        
                    </div>
                    {
                        item?.hidden?
                        <></>
                        :
                        <p className="wft-ss-card-rowtext2">
                        {item.text}
                        </p>
                    }
                    
                    </>
                    ))
                    
                }
                <button className='wft-ss-card-btn' onClick={()=>{
                  document.getElementById("feat-price2").scrollIntoView({behavior:"smooth"});
                    setData({...data,userType:userTypes[0]})
                }}>
                  {"View Pricing"}
                </button>
            </div>
          </div>
          <div className="wft-ss-pricingCont-sup" id='feat-price'>

              <p className="wft-ss-pricingTitle">
                Simple, transparent pricing for Talents
              </p>
              <p className="wft-ss-pricing-text">
              Choose the plan that's right for you. All plans include our core features.
              </p>

          
          <div className="wft-ss-pricingCont">
            {/* {
              data?.userType==userTypes[1]?
              <> */}
            <SubsTalentCard   
                          title={packageTypes[0].title}
                          price={packageTypes[0].price}
                          desc={packageTypes[0].desc}
                          data={free}
                          popular={subTypes[0]==data?.subType}
                          onClick={()=>{
                            openModal(true)
                            setData({...data,userType:userTypes[1],subType:subTypes[0]})
                          }}
                      />
                      <SubsTalentCard   
                          title={packageTypes[1].title}
                          price={packageTypes[1].price}
                          data={pro}
                          desc={packageTypes[1].desc}
                          monthly={false}
                          popular={subTypes[1]==data?.subType}
                          onClick={()=>{
                            openModal(true)
                            setData({...data,userType:userTypes[1],subType:subTypes[1]})
                          }}
                      />
            </div>
              {/* </>
              : */}
              {/* data?.userType==userTypes[0]?
              <> */}
               <div className="wft-ss-pricingCont-sup" id='feat-price2'>

                    <p className="wft-ss-pricingTitle">
                    Simple, transparent pricing for Companies
                    </p>
                    <p className="wft-ss-pricing-text">
                    Choose the plan that's right for you. All plans include our core features.
                    </p>
              <div className="wft-ss-pricingCont">
              <SubsCompanyCard   
                        title={packageTypes2[0].title}
                        price={packageTypes2[0].price}
                        desc={packageTypes2[0].desc}
                        data={free2}
                        popular={data?.subType==subTypes[0]}
                        onClick={()=>{
                            openModal(true)
                            setData({...data,userType:userTypes[0],subType:subTypes[0]})
                          }}
                    />
                    {/* <SubsCompanyCard   
                        title={packageTypes2[1].title}
                        price={packageTypes2[1].price}
                        desc={packageTypes2[1].desc}
                        data={pro2}
                        popular={true}

                    /> */}
                    <SubsCompanyCard   
                        title={packageTypes2[2].title}
                        price={packageTypes2[2].price}
                        desc={packageTypes2[2].desc}
                        data={premium2}
                        popular={data?.subType==subTypes[1]}
                        onClick={()=>{
                            openModal(true)
                            setData({...data,userType:userTypes[0],subType:subTypes[1]})
                          }}
                    />
            
                </div>
            </div>
          </div>
        </div>
    </div>
  )
}
const SubsTalentCard = ({title,price,data,monthly,desc,popular,onClick})=>{
  return(
      <div 
        className={popular?"wft-stc-sc-ps-card border-blue-royal":"wft-stc-sc-ps-card"}
    >
        {
            popular?
            <p className="wft-stc-sc-psc-popular">
                Most Popular
            </p>
            :
            <></>
        }
        
          <p className="wft-stc-sc-psc-title">{title}</p>
          <p className="wft-stc-sc-psc-desc">
                {desc}
            </p>
          <div className={monthly?"wft-stc-sc-psc-price2":"wft-stc-sc-psc-price"}>
              {`$${price} `} <em>{`/ year`}</em>
          </div>
          {
            monthly?
            <p className="wft-stc-sc-psc-monthly">
              ( or $5 / month )
            </p>
            :
            <></>
          }
          <div className="wft-stc-sc-psc-featureCont">

              {
                  data?.map((item)=>(
                      <div className="wft-stc-sc-psc-fc-row">
                          <div className="wft-stc-sc-psc-fcr-feature">
                              {
                                  item?.value?
                                  <FaCheck className='wft-stc-sc-psc-fcr-featureIcon1'/>
                                  :
                                  <RxCross2 className='wft-stc-sc-psc-fcr-featureIcon2'/>
                              }
                              <p className="wft-stc-sc-psc-fcr-featureText">
                                  {item?.title}
                              </p>
                          </div>

                      </div>
                  ))
              }
          </div>
          <button className="wft-stc-sc-psc-btn" onClick={onClick}>
            {`Continue with ${title}`}
          </button>
      </div>
  )

}

const SubsCompanyCard = ({title,price,data,desc,popular,onClick})=>{
  return(
      <div 
        className={ popular?"wft-scc-sc-ps-card border-blue-royal relative":"wft-scc-sc-ps-card"}
    >
        {
            popular?
            <p className="wft-scc-sc-psc-popular">
                Most Popular
            </p>
            :
            <></>
        }
        
          <p className="wft-scc-sc-psc-title">{title}</p>
            <p className="wft-scc-sc-psc-desc">
                {desc}
            </p>
          <div className="wft-scc-sc-psc-price">
              {`$${price}`} <em>{` / year`}</em>
          </div>
          <div className="wft-scc-sc-psc-featureCont">

              {
                  data?.map((item)=>(
                      <div className="wft-scc-sc-psc-fc-row">
                          <div className="wft-scc-sc-psc-fcr-feature">
                              {
                                  item?.value?
                                  <FaCheck className='wft-scc-sc-psc-fcr-featureIcon1'/>
                                  :
                                  <RxCross2 className='wft-scc-sc-psc-fcr-featureIcon2'/>
                              }
                              <p className="wft-scc-sc-psc-fcr-featureText">
                                  {item?.title}
                              </p>
                          </div>

                      </div>
                  ))
              }
          </div>
          <button className="wft-scc-sc-psc-btn" onClick={onClick}>
            {`Continue with ${title}`}
          </button>
      </div>
  )

}



export default Features
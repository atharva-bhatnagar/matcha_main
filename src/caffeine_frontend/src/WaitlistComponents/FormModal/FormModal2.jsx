import React, { useMemo, useState } from 'react'
import './formModal.css'
import { ImCross } from "react-icons/im";
import toast from 'react-hot-toast';
import axios, { AxiosError } from 'axios';
import ReactModal from 'react-modal';
import Loader from '../../components/reusables/loader/Loader';
import {node_url} from '../../../../../development.config.js'
import countryList from 'react-select-country-list';
import { Switch } from 'antd';
import { IoIosInformationCircleOutline } from 'react-icons/io';
import { caffeine_backend } from '../../../../declarations/caffeine_backend/index.js';

const industries = [
    "Information Technology",
    "Finance & Banking",
    "Healthcare & Pharmaceuticals",
    "Education & E-Learning",
    "Marketing & Advertising",
    "Manufacturing & Engineering",
    "Retail & E-Commerce",
    "Media & Entertainment",
    "Consulting & Professional Services",
    "Logistics & Supply Chain"
  ];

  const location=[
    "HQ",
    "Remote",

  ]
  
const avail=[
    "Less than 10 hours",
    "10 - 20 hours",
    "20 - 30 hours",
    "30 - 40 hours",
    "40+ hours",
  
  ]
  const rates=[
    "$10-25/hour",
    "$25-50/hour",
    "$50-75/hour",
    "$75-100/hour",
    "$100+ hours",
    "Project Based",
    "Negotiable"
  ]
  const exps=[
    "0-1 years",
    "2-3 years",
    "4-5 years",
    "6-10 years",
    "10+ years",
  ]
  
  const roles= [
    "Web Developer",
    "App Developer",
    "UI/UX Designer",
    "Data Analyst",
    "Product Manager",
    "Project Manager",
    "Blockchain Developer",
    "AI/ML Engineer",
    "Cybersecurity Specialist",
    "Frontend Developer",
    "Backend Developer",
    "DevOps Engineer",
    "Content Writer",
    "Graphic Designer",
    "Digital Marketer",
    "QA / Test Engineer",
    "Customer Support",
    "Sales Executive",
    "HR / Talent Acquisition",
    "Business Analyst",
    "Community Manager",
    "Other (Choose custom)"
  ];
  const companySizes = [
    "1-10 employees",
    "11-50 employees",
    "51-200 employees",
    "201-500 employees",
    "501-1000 employees",
    "1001+ employees"
  ];
  
const FormModal2 = ({setData,openModal,data,subTypes,userTypes,setSubmitted}) => {
const countryOptions=useMemo(()=>countryList().getData(),[])
    const [agreed,setAgreed]=useState(false)
    const [other,setOther]=useState("")

    const [loading,setLoading]=useState(false)
    const [tdata,setTData]=useState({
      country:countryOptions[0]?.label,
      city:"",
      bio:"",
      role:roles[0],
      exp:exps[0],
      availability:avail[0],
      rate:rates[0],
    })

    const [cdata,setCData]=useState({
        industry:industries[0],
        headCount:companySizes[0],
        location:location[0]
    })

    const [userData,setUserData]=useState({
        is_public:true,
        looking_actively:true
    })

    function isAgentCertError(error) {
        return (
          error?.message?.includes("Signature verification failed") ||
          error?.toString()?.includes("Invalid certificate")
        );
      }

    async function register() {
        try {
            const {company,website,email,name,linkedIn,userType,subType}=data
            setLoading(true)
            if(!agreed){
                setLoading(false)
                toast.error("Please agree to sign up for updates")
                return
            }

            if(userType==userTypes[0]){
                if(company=="" || email==""){
                    setLoading(false)
                    toast.error("Please do not leave any field empty")
                    return
                }

                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email)) {
                    setLoading(false)
                    toast.error("Please enter a valid email address.");
                  return;
                }

                const websiteRegex = /^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/.*)?$/;
                if (website!="" && !websiteRegex.test(website)) {
                    setLoading(false)
                    toast.error("Please enter a valid website URL.");
                    return;
                }
                const new_id=`c_${data?.email}`
                const newdata={
                    Company:{data:{
                        id:new_id,
                        subscription:data?.subType,
                        name:data?.company,
                        email:data?.email,
                        website:data?.website,
                        head_count:cdata.headCount,
                        location:cdata.location,
                        industry:cdata.industry,
                        cancel:"dnf",
                        email_sub:true
                    }}
                }

                const res=await caffeine_backend.add_to_waitlist(newdata)
                console.log(res)

                if(res!=null && res?.Ok!=undefined){
                    openModal(false)
                    toast.success("Added to the waitlist !")
                    setSubmitted(true)
                    setLoading(false)
                    setData({
                        name:"",
                        website:"",
                        email:"",
                        company:"",
                        linkedIn:"",
                        userType:userTypes[0],
                        subType:subTypes[1]
                    })
                    setCData({
                        industry:industries[0],
                        headCount:companySizes[0],
                        location:location[0]
                    })
                    
                    return
                }else{
                    setLoading(false)
                    toast.error(res?.Err) 
                    return
                }

            }else{
                if(name=="" || email=="" || tdata.bio=="" || tdata.city==""){
                    setLoading(false)
                    toast.error("Please do not leave any field empty")
                    return
                }

                if(tdata.role==roles[21] && other==""){
                    setLoading(false)
                    toast.error("Please do not leave Professional Role empty")
                    return
                }

                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email)) {
                    setLoading(false)
                    toast.error("Please enter a valid email address.");
                  return;
                }

                // const linkedinRegex = /^https:\/\/(www\.)?linkedin\.com\/in\/[a-zA-Z0-9-_]+\/?$/;
                // if (linkedIn!="" && linkedinRegex.test(linkedin)) {
                //     toast.error("Please enter a valid LinkedIn profile URL.");
                //     setLoading(false)
                //     return;
                // }

                const new_id=`t_${data?.email}`
                const newdata={
                    Talent:{
                        data:{
                            id : new_id,
                            bio : tdata.bio,
                            exp : tdata.exp,
                            is_public : userData.is_public,
                            looking_actively : userData.looking_actively,
                            country : tdata.country,
                            subscription : data?.subType,
                            city : tdata.city,
                            name : data?.name,
                            rate : tdata.rate,
                            role : tdata.role==roles[21]?other:tdata.role,
                            email : data?.email,
                            availability : tdata.availability,
                            email_sub : true,
                            cancel : "fdf"
                        }
                    }
                }
                const res=await caffeine_backend.add_to_waitlist(newdata)
                console.log(res)

                if(res!=null && res?.Ok!=undefined){
                    openModal(false)
                    toast.success("Added to the waitlist !")
                    setSubmitted(true)
                    setLoading(false)
                    setData({
                        name:"",
                        website:"",
                        email:"",
                        company:"",
                        linkedIn:"",
                        userType:userTypes[0],
                        subType:subTypes[1]
                    })
                    setTData({
                        country:countryOptions[0]?.label,
                        city:"",
                        bio:"",
                        role:roles[0],
                        exp:exps[0],
                        availability:"",
                        rate:rates[0],
                      })
                      setUserData({
                        is_public:true,
                        looking_actively:true
                    })
                    return
                }else{
                    setLoading(false)
                    toast.error(res?.Err) 
                    return
                }

            }
        } catch (error) {
            if(isAgentCertError(error)){
                setTimeout(() => {
                    toast.success("Your email is now added to the waitlist")
                    setLoading(false)
                }, 2000);
                return
            }
            setLoading(false)
            toast.error("Please try again")
            console.log(error)
        }
    }

  return (
    <div className={data?.userType==userTypes[1]?'wfm mt-48':'wfm'}>
        <ImCross className='wfm-close' onClick={()=>{
            openModal(false)
        }}/>
        <img 
            src="matchaLogoBlue.png" 
            alt="matcha" 
            className="wfm-logo" 
        />
        <div className="wfm-inp-cont">
            <p className="wfm-inp-p">
                Which of the following best describes you?*
            </p>
            <select 
                className='wfm-inp'
                value={data?.userType}
                onChange={(e)=>setData({...data,userType:e.target.value})}
            >
                {
                    userTypes?.map((user_type)=>(
                        <option 
                            value={user_type}
                            className='wfm-inp'
                        >
                            {user_type}
                        </option>
                    ))
                }
            </select>
        </div>
        {
            data?.userType==userTypes[0]?
            <>
                <div className="wfm-inp-cont">
                    <p className='wfm-inp-p'>
                        Company Name*
                    </p>
                    <input 
                        type="text" 
                        value={data?.company}
                        onChange={(e)=>setData({...data,company:e.target.value})}
                        className='wfm-inp'
                        placeholder='Enter your company name'

                    />
                </div>
                <div className="wfm-inp-cont">
                    <p className='wfm-inp-p'>
                        Email address*
                    </p>
                    <input 
                        type="email" 
                        value={data?.email}
                        onChange={(e)=>setData({...data,email:e.target.value})}
                        className='wfm-inp'
                        placeholder='Enter your email address'

                    />
                </div>
                {/* <div className="wfm-inp-cont">
                    <p className='wfm-inp-p'>
                        Website
                    </p>
                    <input 
                        type="text" 
                        value={data?.website}
                        onChange={(e)=>setData({...data,website:e.target.value})}
                        className='wfm-inp'
                        placeholder='Enter your company website'

                    />
                </div> */}
            </>
            :
            <>
                <div className="wfm-inp-cont">
                    <p className='wfm-inp-p'>
                        Full Name*
                    </p>
                    <input 
                        type="text" 
                        value={data?.name}
                        onChange={(e)=>setData({...data,name:e.target.value})}
                        className='wfm-inp'
                        placeholder='Enter your full name'
                    />
                </div>

                <div className="wfm-inp-cont">
                    <p className='wfm-inp-p'>
                        Email address*
                    </p>
                    <input 
                        type="email" 
                        value={data?.email}
                        onChange={(e)=>setData({...data,email:e.target.value})}
                        className='wfm-inp'
                        placeholder='Enter your email address'

                    />
                </div>
                {/* <div className="wfm-inp-cont">
                    <p className='wfm-inp-p'>
                        LinkedIn
                    </p>
                    <input 
                        type="text" 
                        value={data?.linkedIn}
                        onChange={(e)=>setData({...data,linkedIn:e.target.value})}
                        className='wfm-inp'
                        placeholder='Enter your linkedin profile'

                    />
                </div> */}
            </>
        }
        <div className="wfm-inp-cont">
            <p className="wfm-inp-p">
                Which subscription would you like to opt for?*
            </p>
            <select 
                className='wfm-inp'
                value={data?.subType}
                onChange={(e)=>setData({...data,subType:e.target.value})}
            >
                {
                    data?.subType==subTypes[0]?
                    subTypes?.map((sub_type)=>(
                        <option 
                            value={sub_type}
                            className='wfm-inp'
                        >
                            {sub_type}
                        </option>
                    ))
                    :
                    <option 
                            value={subTypes[1]}
                            className='wfm-inp'
                        >
                            {subTypes[1]}
                    </option>
                }
            </select>
        </div>

        {
            data?.userType==userTypes[0]?
            <>
             <div className="wfm-inp-cont">
                    <p className='wfm-inp-p'>
                        Website
                    </p>
                    <input 
                        type="text" 
                        value={data?.website}
                        onChange={(e)=>setData({...data,website:e.target.value})}
                        className='wfm-inp'
                        placeholder='Enter your company name'

                    />
                </div>
            <div className="wfm-inp-cont">
                <p className="wfm-inp-p">Industry*</p>
                <select
                    className="wfm-inp"
                    value={cdata.industry}
                    onChange={(e)=>setCData({...cdata,industry:e.target.value})}
                >
                    {
                    industries.map((a)=>(
                        <option value={a} className="wfm-inp">{a}</option>
                    ))
                    }
                </select>
            </div>
            <div className="wfm-inp-cont">
                <p className="wfm-inp-p">HeadCount*</p>
                <select
                    className="wfm-inp"
                    value={cdata.headCount}
                    onChange={(e)=>setCData({...cdata,headCount:e.target.value})}
                >
                    {
                    companySizes.map((a)=>(
                        <option value={a} className="wfm-inp">{a}</option>
                    ))
                    }
                </select>
            </div>
            <div className="wfm-inp-cont">
                <p className="wfm-inp-p">Location*</p>
                <select
                    className="wfm-inp"
                    value={cdata.location}
                    onChange={(e)=>setCData({...cdata,location:e.target.value})}
                >
                    {
                    location.map((a)=>(
                        <option value={a} className="wfm-inp">{a}</option>
                    ))
                    }
                </select>
            </div>
            </>
            :
            <>
            <div className="wfm-inp-cont">
                <p className="wfm-inp-p">Country*</p>
            <select
                value={tdata.country}
                className="wfm-inp"
                onChange={(e)=>{
                //   if(countrySelect==e.target.value){
                //     return
                //   }
                  setTData({...tdata,country:e.target.value})
                }}
               >
                {
                  [...countryOptions].map((a)=>(
                    <option value={a.label} className="wfm-inp">{a.label}</option>
                  ))
                }
               </select>
            </div>
            <div className="wfm-inp-cont">
                    <p className='wfm-inp-p'>
                        City*
                    </p>
                    <input 
                        type="text" 
                        value={tdata?.city}
                        onChange={(e)=>setTData({...tdata,city:e.target.value})}
                        className='wfm-inp'
                        placeholder='Enter your city name'

                    />
                </div>
            <div className="wfm-inp-cont">
                <p className='wfm-inp-p'>
                            Short Bio*
                        </p>
                <textarea
                    value={tdata.bio}
                    onChange={(e)=>{
                    setTData({...tdata,bio:e.target.value})
                    }}
                    className="wfm-inp"
                    rows={6}
                />
            </div>
            <div className="wfm-inp-cont">
                <p className="wfm-inp-p">Main Professional Role*</p>
                <select
                    value={tdata.role}
                    className="wfm-inp"
                    onChange={(e)=>{
                    //   if(countrySelect==e.target.value){
                    //     return
                    //   }
                    setTData({...tdata,role:e.target.value})
                    }}
                >
                    {
                    roles.map((a)=>(
                        <option value={a} className="wfm-inp">{a}</option>
                    ))
                    }
                </select>
            </div>
            {
                tdata.role==roles[21]?
                <div className="wfm-inp-cont">
                    <p className='wfm-inp-p'>
                        Custom Professional Role*
                    </p>
                    <input 
                        type="text" 
                        value={other}
                        onChange={(e)=>setOther(e.target.value)}
                        className='wfm-inp'
                        placeholder='Enter your Professional Role'

                    />
                </div>
                :
                <></>
            }
            <div className="wfm-inp-cont">
                <p className="wfm-inp-p">Years of Experience*</p>
                <select
                    value={tdata.exp}
                    className="wfm-inp"
                    onChange={(e)=>{
                    //   if(countrySelect==e.target.value){
                    //     return
                    //   }
                    setTData({...tdata,exp:e.target.value})
                    }}
                >
                    {
                    exps.map((a)=>(
                        <option value={a} className="wfm-inp">{a}</option>
                    ))
                    }
                </select>
            </div>
            <div className="wfm-inp-cont">
                <p className="wfm-inp-p">Weekly Availability*</p>
                <select
                    value={tdata.availability}
                    className="wfm-inp"
                    onChange={(e)=>{
                    //   if(countrySelect==e.target.value){
                    //     return
                    //   }
                    setTData({...tdata,availability:e.target.value})
                    }}
                >
                    {
                    avail.map((a)=>(
                        <option value={a} className="wfm-inp">{a}</option>
                    ))
                    }
                </select>
            </div>
            <div className="wfm-inp-cont">
                <p className="wfm-inp-p">Hourly or Project Rate*</p>
                <select
                    value={tdata.rate}
                    className="wfm-inp"
                    onChange={(e)=>{
                    //   if(countrySelect==e.target.value){
                    //     return
                    //   }
                    setTData({...tdata,rate:e.target.value})
                    }}
                >
                    {
                    rates.map((a)=>(
                        <option value={a} className="wfm-inp">{a}</option>
                    ))
                    }
                </select>
            </div>
            <div className="flex flex-col w-full items-end gap-5">
                <div className="ept-fc-switchrow">
                    <p className="ept-fc-switchtext">
                        Actively Looking?
                    </p>
                    
                    <Switch
                        className='ept-fc-switch'
                        checked={userData?.looking_actively}
                        onChange={(checked)=>setUserData({...userData,looking_actively:checked})}
                    />
                    <IoIosInformationCircleOutline 
                        className='ept-fc-switchicon'
                        title='This will determine if your profile will be shown to others as actively looking or not'
                    />
                </div>
                <div className="ept-fc-switchrow">
                    <p className="ept-fc-switchtext">
                        Set Profile to Public?
                    </p>
                    
                    <Switch
                        className='ept-fc-switch'
                        checked={userData?.is_public}
                        onChange={(checked)=>setUserData({...userData,is_public:checked})}
                    />
                    <IoIosInformationCircleOutline 
                        className='ept-fc-switchicon'
                        title='Public profiles will be shown to others'
                    />
                </div>
        </div>
            </>
        }

        {/* {
            data?.userType==userTypes[0]?
            <div className="wfm-inp-cont">
                <p className="wfm-inp-p">
                Which of the following describe your company? * 
                </p>
                <div className="wfm-checkList">
                    <div className="wfm-check-cont">
                        <input 
                            type="checkbox"  
                            className='wfm-check'
                        />
                        <p className="wfm-checkText">
                        AI & Machine Learning Solutions
                        </p>
                    </div>
                    <div className="wfm-check-cont">
                        <input 
                            type="checkbox"  
                            className='wfm-check'
                        />
                        <p className="wfm-checkText">
                        Fintech & Payments

                        </p>
                    </div>
                    <div className="wfm-check-cont">
                        <input 
                            type="checkbox"  
                            className='wfm-check'
                        />
                        <p className="wfm-checkText">
                        Marketing, Growth & Community Building
                        </p>
                    </div>
                    <div className="wfm-check-cont">
                        <input 
                            type="checkbox"  
                            className='wfm-check'
                        />
                        <p className="wfm-checkText">
                        Design & UI/UX Services
                        </p>
                    </div>
                    <div className="wfm-check-cont">
                        <input 
                            type="checkbox"  
                            className='wfm-check'
                        />
                        <p className="wfm-checkText">
                        Software Development & IT Consulting                    
                    </p>
                    </div>
                    <div className="wfm-check-cont">
                        <input 
                            type="checkbox"  
                            className='wfm-check'
                        />
                        <p className="wfm-checkText">
                        Other                    
                    </p>
                    </div>
                </div>
                
            </div>
            :
            <div className="wfm-inp-cont">
                <p className="wfm-inp-p">
                Do you have prior experience in any of the following? * 
                </p>
                <div className="wfm-checkList">
                    <div className="wfm-check-cont">
                        <input 
                            type="checkbox"  
                            className='wfm-check'
                        />
                        <p className="wfm-checkText">
                            AI
                        </p>
                    </div>
                    <div className="wfm-check-cont">
                        <input 
                            type="checkbox"  
                            className='wfm-check'
                        />
                        <p className="wfm-checkText">
                            Blockchain Crypto
                        </p>
                    </div>
                    <div className="wfm-check-cont">
                        <input 
                            type="checkbox"  
                            className='wfm-check'
                        />
                        <p className="wfm-checkText">
                            Design Tools (Adobe, Figma, Canva etc.)
                        </p>
                    </div>
                    <div className="wfm-check-cont">
                        <input 
                            type="checkbox"  
                            className='wfm-check'
                        />
                        <p className="wfm-checkText">
                            Website Creation
                        </p>
                    </div>
                    <div className="wfm-check-cont">
                        <input 
                            type="checkbox"  
                            className='wfm-check'
                        />
                        <p className="wfm-checkText">
                        Fintech
                        </p>
                    </div>
                    <div className="wfm-check-cont">
                        <input 
                            type="checkbox"  
                            className='wfm-check'
                        />
                        <p className="wfm-checkText">
                        Marketing, Growth & Community Building
                        </p>
                    </div>
                    
                </div>
                
            </div>
        } */}
       
        

        
        {/* <div className="wfm-inp-cont">
            <p className="wfm-inp-p">
            Do you have prior experience in any of the following? * 
            </p>
            <div className="wfm-checkList">
                <div className="wfm-check-cont">
                    <input 
                        type="checkbox"  
                        className='wfm-check'
                    />
                    <p className="wfm-checkText">
                        CryptoJobs
                    </p>
                </div>
                <div className="wfm-check-cont">
                    <input 
                        type="checkbox"  
                        className='wfm-check'
                    />
                    <p className="wfm-checkText">
                        Web3 career
                    </p>
                </div>
                <div className="wfm-check-cont">
                    <input 
                        type="checkbox"  
                        className='wfm-check'
                    />
                    <p className="wfm-checkText">
                        Remote3
                    </p>
                </div>
                <div className="wfm-check-cont">
                    <input 
                        type="checkbox"  
                        className='wfm-check'
                    />
                    <p className="wfm-checkText">
                        Web3 jobs
                    </p>
                </div>
                <div className="wfm-check-cont">
                    <input 
                        type="checkbox"  
                        className='wfm-check'
                    />
                    <p className="wfm-checkText">
                        Bondex
                    </p>
                </div>
                <div className="wfm-check-cont">
                        <input 
                            type="checkbox"  
                            className='wfm-check'
                        />
                        <p className="wfm-checkText">
                        Other                    
                    </p>
                </div>
            </div>
        </div> */}
        <div className="wfm-checkCont">
            <input 
                type="checkbox" 
                checked={agreed}  
                className='wfm-check'
                onChange={(e)=>setAgreed(e.target.checked)}
            />
            <p className="wfm-check-text">
            Signing up secures your waitlist spot and keeps you updated with Matcha news, updates, and insights. You can unsubscribe anytime. Click to accept.
            </p>
        </div>
        <button className='wfm-submit' onClick={register}>
            Submit Application
        </button>
        <ReactModal
          isOpen={loading}
          className='modal'
          ariaHideApp={false}
          style={{ 
              overlay: { backdropFilter: 'blur(3px)' , zIndex:50, backgroundColor:'rbg(0,0,0,0%)',}, 
          }}
        >
          <Loader
          />
        </ReactModal>
    </div>
  )
}

export default FormModal2
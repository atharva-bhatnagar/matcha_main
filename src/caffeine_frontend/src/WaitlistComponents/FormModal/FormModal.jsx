import React, { useState } from 'react'
import './formModal.css'
import { ImCross } from "react-icons/im";
import toast from 'react-hot-toast';
import axios, { AxiosError } from 'axios';
import ReactModal from 'react-modal';
import Loader from '../../components/reusables/loader/Loader';
import {node_url} from '../../../../../development.config.js'

const FormModal = ({setData,openModal,data,subTypes,userTypes}) => {
    const [loading,setLoading]=useState(false)

    async function register() {
        try {
            const {company,website,email,name,linkedIn,userType,subType}=data
            setLoading(true)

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
                let new_id=userType==userTypes[0]?`c_${data?.email}`:`t_${data?.email}`
                const node_res=await axios.post(`${node_url}/api/waitlist/register`,{
                    email:data?.email,
                    user_id:new_id,
                    name:data?.name,
                    company:data?.company,
                    website:data?.website,
                    linkedIn:data?.linkedin,
                    user_type:'c',
                    sub_type:subType
                });
                console.log(node_res)
                if(node_res?.data?.msg=="Added to waitlist"){
                    openModal(false)
                    toast.success("Added to the waitlist !")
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
                    return
                }else{
                    setLoading(false)
                    toast.error(node_res?.data?.msg) 
                    return
                }

            }else{
                if(name=="" || email==""){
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

                const linkedinRegex = /^https:\/\/(www\.)?linkedin\.com\/in\/[a-zA-Z0-9-_]+\/?$/;
                if (linkedIn!="" && linkedinRegex.test(linkedin)) {
                    toast.error("Please enter a valid LinkedIn profile URL.");
                    setLoading(false)
                    return;
                }

                let new_id=userType==userTypes[0]?`c_${data?.email}`:`t_${data?.email}`
                const node_res=await axios.post(`${node_url}/api/waitlist/register`,{
                    email:data?.email,
                    user_id:new_id,
                    name:data?.name,
                    company:data?.company,
                    website:data?.website,
                    linkedIn:data?.linkedin,
                    user_type:'t',
                    sub_type:subType
                });
                console.log(node_res)
                if(node_res?.data?.msg=="Added to waitlist"){
                    openModal(false)
                    toast.success("Added to the waitlist !")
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
                    return
                }else{
                    setLoading(false)
                    toast.error(node_res?.data?.msg) 
                    return
                }

            }
        } catch (error) {
            setLoading(false)
            toast.error("Please try again")
            console.log(error)
        }
    }
  return (
    <div className='wfm'>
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
                <div className="wfm-inp-cont">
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
                </div>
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
                <div className="wfm-inp-cont">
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
                </div>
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
        }
       
        

        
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

export default FormModal
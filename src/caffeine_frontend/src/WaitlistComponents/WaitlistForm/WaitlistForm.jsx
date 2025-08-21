import React, { useState } from 'react'
import './waitlistForm.css'
import ReactModal from 'react-modal'
import Loader from '../../components/reusables/loader/Loader'
import toast from 'react-hot-toast'
import axios from 'axios'
import { node_url } from '../../../../../development.config'

const userTypes=[
    "Company",
    "Candidate"
]

const WaitlistForm = () => {
    const [userType,setUserType]=useState(userTypes[0])
    const [data,setData]=useState({
        name:"",
        website:"",
        email:"",
        company:"",
        linkedin:""
    })
    const [loading,setLoading]=useState(false)

    async function register() {
        try {
            const {company,website,email,name,linkedin}=data
            setLoading(true)

            if(userType==userTypes[0]){
                if(company=="" || website=="" || email==""){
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
                if (!websiteRegex.test(website)) {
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
                    user_type:'c'
                });
                console.log(node_res)
                if(node_res?.data?.msg=="Added to waitlist"){
                    toast.success("Added to the waitlist !")
                    setLoading(false)
                    setData({
                        name:"",
                        website:"",
                        email:"",
                        company:"",
                        linkedin:""
                    })
                    return
                }else{
                    setLoading(false)
                    toast.error(node_res?.data?.msg) 
                    return
                }

            }else{
                if(name=="" || linkedin=="" || email==""){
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
                if (!linkedinRegex.test(linkedin)) {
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
                    user_type:'t'
                });
                console.log(node_res)
                if(node_res?.data?.msg=="Added to waitlist"){
                    toast.success("Added to the waitlist !")
                    setLoading(false)
                    setData({
                        name:"",
                        website:"",
                        email:"",
                        company:"",
                        linkedin:""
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
    <div className='w-joinform' id='wl-joinform'>
        <div className="wjf-subsec">
          <div className="wjf-ss-datacont">
            <h2 className="wjf-ss-dc-title">SignUp Early to get extra benefits</h2>
 
          </div>
          <div className="wjf-formcont">
        <div className="wjf-fcr-selectcont">
                    <p className="wjf-fcr-selectlabel">You are a</p>
                    <select 
                        className="wjf-fcr-select" 
                        value={userType}
                        onChange={(e)=>setUserType(e.target.value)}
                    >
                        {
                            userTypes.map((item)=>(
                                <option className='wjf-fcr-option' value={item}>
                                    {item}
                                </option>
                            ))
                        }
                    </select>             
                </div>
                
                {
                    userType=="Company"?
                    <>
                        <div className="wjf-fc-inpcont-full">
                            <p className="wjf-fc-label">Company Name</p>
                            <input 
                                type="text" 
                                className="wjf-fc-inp"
                                value={data.company}
                                onChange={(e)=>setData({...data,company:e.target.value})}
                            /> 
                        </div>
                        <div className="wjf-fc-inpcont-full">
                            <p className="wjf-fc-label">Email</p>
                            <input 
                                type="text" 
                                className="wjf-fc-inp"
                                value={data.email}
                                onChange={(e)=>setData({...data,email:e.target.value})}
                            /> 
                        </div>
                        <div className="wjf-fc-inpcont-full">
                            <p className="wjf-fc-label">Website</p>
                            <input 
                                type="text" 
                                className="wjf-fc-inp"
                                value={data.website}
                                onChange={(e)=>setData({...data,website:e.target.value})}
                            /> 
                        </div>
                    </>
                    :
                    <>
                        <div className="wjf-fc-inpcont-full">
                            <p className="wjf-fc-label">Full Name</p>
                            <input 
                                type="text" 
                                className="wjf-fc-inp"
                                value={data.name}
                                onChange={(e)=>setData({...data,name:e.target.value})}
                            /> 
                        </div>
                        <div className="wjf-fc-inpcont-full">
                            <p className="wjf-fc-label">Email</p>
                            <input 
                                type="text" 
                                className="wjf-fc-inp"
                                value={data.email}
                                onChange={(e)=>setData({...data,email:e.target.value})}
                            /> 
                        </div>
                        <div className="wjf-fc-inpcont-full">
                            <p className="wjf-fc-label">LinkedIn</p>
                            <input 
                                type="text" 
                                className="wjf-fc-inp"
                                value={data.linkedin}
                                onChange={(e)=>setData({...data,linkedin:e.target.value})}
                            /> 
                        </div>
                    </>
                }
                
            <button className="wjf-joinbtn" onClick={register}>
                Join our Waitlist
            </button>
          </div>
        </div>
        <ReactModal
          isOpen={loading}
          className='modal'
          ariaHideApp={false}
          style={{ 
              overlay: { backdropFilter: 'blur(3px)' , zIndex:50, backgroundColor:'rbg(0,0,0,0%)'}, 
          }}
        >
          <Loader />
        </ReactModal>
    </div>
  )
}

export default WaitlistForm
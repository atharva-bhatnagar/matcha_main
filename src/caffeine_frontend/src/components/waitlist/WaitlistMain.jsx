import React, { useEffect, useState } from 'react'
import './waitlist.css'
import ReactModal from 'react-modal'
import Loader from '../reusables/loader/Loader'
import toast from 'react-hot-toast'
import { caffeine_backend } from '../../../../declarations/caffeine_backend'

const WaitlistMain = () => {
    const [email,setEmail]=useState("")
    const [loading,setLoading]=useState(false)

    function isAgentCertError(error) {
        return (
          error?.message?.includes("Signature verification failed") ||
          error?.toString()?.includes("Invalid certificate")
        );
      }
      

    async function addToWaitlist(){
        try {
            setLoading(true)
            if(email==""){
                toast.error("Cannot leave the email empty")
                setLoading(false)
                return
            }
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                toast.error("Please enter a valid email address");
                setLoading(false);
                return;
            }
            const res=await caffeine_backend.add_to_waitlist(email)
            console.log(res)
            if(res!=null && res?.Ok!=undefined){
                toast.success("Your email is now added to the waitlist")
            }else{
                toast.error(res?.Err)
            }
            setLoading(false)
        } catch (error) {
            if(isAgentCertError(error)){
                setTimeout(() => {
                    toast.success("Your email is now added to the waitlist")
                    setLoading(false)
                }, 2000);
                return
            }
            setLoading(false)
            console.log(error)
            toast.error("Some error occurred please try again !")
        }
    }

    async function getWaitlist() {
        const res=await caffeine_backend.get_waitlist()
        console.log(res)
    }

    useEffect(()=>{
        getWaitlist()
    },[])
  return (
    <div className='wl-main'>
        <div className="wl-bg-cont">
            <img src="bg_circle.png" alt="bg" className='wl-bg-circle' />
        </div>
        <img src="matchaLogo.png" alt="matcha" className='wl-ain-logo' />
        <div className="wl-infocont">
            <p className="wl-ic-title">
            Waitlist is open.
            </p>
            <p className="wl-ic-subtitle">
            Matcha connects projects and freelancers across the ICP ecosystem. Be first to find work or post jobs.
            </p>
            <div className="wl-ic-inp-cont">
                <input 
                    type="email" 
                    className="wl-ic-inp" 
                    value={email} 
                    onChange={(e)=>setEmail(e.target.value)} 
                    placeholder='Enter your email'
                />
                <button className="wl-ic-btn" onClick={addToWaitlist}>
                Join the Waitlist
                </button>
            </div>
        </div>
        <div className="wl-builtby-cont">
            <p className="wl-bbc-text">
            Built by 
            </p>
            <img src="qll.png" alt="qll" className="wl-bbc-img" />
            <p className="wl-bbc-text">
            Powered by the 
            </p>
            <img src="icp_new.png" alt="icp" className="wl-bbc-img" />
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

export default WaitlistMain
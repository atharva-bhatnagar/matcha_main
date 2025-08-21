import React, { useEffect, useState } from 'react'
import {useNavigate} from 'react-router-dom'
import Navbar from '../components/reusables/navbar/Navbar'
import Footer from '../components/reusables/footer/Footer'
import './verifyEmail.css'
import toast from 'react-hot-toast'
import ReactModal from 'react-modal'
import Loader from '../components/reusables/loader/Loader'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { Principal } from '@dfinity/principal'
import { node_url } from '../../../../development.config'
import { updateUser } from '../redux/user/userSlice'

const VerifyEmail = () => {
    const nav=useNavigate()
    const [loading,setLoading]=useState(false)
    const auth=useSelector(state=>state.auth.value)
    const user=useSelector(state=>state.user.value)
    const actor=useSelector(state=>state.actor.value)
    const [otp,setOtp]=useState("")
    const dispatch=useDispatch()

    async function checkVerified(){
        try {
            setLoading(true)
            let is_comp=(user?.user_type=="c")
            let userId=(user?.user_type=="c")?`c_${Principal.fromText(auth?.principal)}`:`t_${Principal.fromText(auth?.principal)}`
            console.log(userId)
            let userRes=await axios.get(`${node_url}/api/users/${userId}`)
            if(userRes?.data?.email!=undefined){
                setLoading(false)

                if(userRes?.data?.verified){
                    toast.success("Your email is verified successfully!")
                    if(is_comp){
                        nav('/companySubscription')
                    }else{
                        nav('/talentSubscription')
                    }
                }else{
                    toast.error("Your email is not verified yet!")
                }
            }else{
                toast.error("Error fetching user from backend")
                setLoading(false)
            }
        } catch (error) {
            console.log(error)
            toast.error("Please verify through email agian")
            setLoading(false)
        }
    }

    async function verifyOTP(){
        try {
            setLoading(true)
            let is_comp=(user?.user_type=="c")
            if(otp?.length<6){
                setLoading(false)
                toast.error("Please enter a valid OTP")
                return
            }
            if(is_comp){
                const res=await actor.verify_company_email(otp)
                console.log(res)
                if(res!=null && res?.Ok!=undefined){
                    setLoading(false)
                    dispatch(updateUser({
                        ...res?.Ok,
                        user_type:"c"
                    }))
                    toast.success("Email verified successfully")
                    nav('/companySubscription')
                }else{
                    setLoading(false)
                    toast.error(res?.Err)
                }
            }else{
                const res=await actor.verify_talent_email(otp)
                console.log(res)
                if(res!=null && res?.Ok!=undefined){
                    setLoading(false)
                    dispatch(updateUser({
                        ...res?.Ok,
                        user_type:"t"
                    }))
                    toast.success("Email verified successfully")
                    nav('/talentSubscription')
                }else{
                    setLoading(false)
                    toast.error(res?.Err)
                }
            }
        } catch (error) {
            console.log(error)
            toast.error("Please try again")
            setLoading(false)
        }
    }

    useEffect(()=>{
        if(auth?.principal==""){
            nav('/')
        }
    },[])

  return (
    <div className='page'>
        <Navbar nav={nav}/>
        <div className="vem-main">
            <div className="vemm-subSec">
                <p className="vemm-sc-text">
                You have mail! Please check the email used to register on Matcha and follow the instructions to complete your registration.                
                </p>
                <p className="vemm-sc-text">
                Once you have received an OTP, please enter below and verify to enter Matcha. 

                </p>
                <input 
                    type="text" 
                    className='vemm-sc-inp' 
                    value={otp}
                    onChange={(e)=>{
                        if(e.target.value.length>6){
                            return
                        }
                        setOtp(e.target.value)
                    }}
                    placeholder='Please enter OTP'
                />
                <button className="vemm-sc-btn" onClick={verifyOTP}>
                    Verify OTP
                </button>
            </div>
        </div>
        <Footer nav={nav}/>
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

export default VerifyEmail
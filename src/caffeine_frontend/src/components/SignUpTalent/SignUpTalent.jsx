import React, { useState } from 'react'
import './signUpTalent.css'
import ReactModal from 'react-modal'
import Loader from '../reusables/loader/Loader'
import { useDispatch, useSelector } from 'react-redux'
import { updateTemp } from '../../redux/temp/tempSlice'
import {toast} from 'react-hot-toast'
import axios from 'axios'
import { node_url } from '../../../../../development.config'

const SignUpTalent = ({nav}) => {
    const [data,setData]=useState({
        fname:"",
        lname:"",
        email:"",
    })
    const [checked,setChecked]=useState(false)
    const [loading,setLoading]=useState()
    const actor=useSelector(state=>state.actor?.value)
    const dispatch=useDispatch()
    const auth=useSelector(state=>state.auth.value)

    async function register(){
        try {
            if(data?.fname=="" || data?.lname=="" || data.email==""){
                toast.error("Please do not leave any fields empty !")
                return
            }
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if(!emailPattern.test(data.email)){
                toast.error("Please enter a valid email")
                return
            }
            if(!checked){
                toast.error("Please agree to our policies")
                return 
            }
            setLoading(true)
            const res=await actor?.register_talent(data?.fname,data?.lname,data?.email)
            console.log(res)
            if(res!=null & res?.Ok!=undefined){
                // const node_res=await axios.post(`${node_url}/api/users/register`,{
                //     email:data?.email,
                //     user_id:`t_${auth?.principal}`,
                //     is_comp:false,
                //     name:`${data?.fname} ${data?.lname}`
                // });
                // console.log(node_res)
                // if(node_res?.data?.msg=="Verification email sent"){
                //     toast.success("registration complete !")
                //     setLoading(false)
                //     nav('/verifyEmail')
                // }else{
                //     setLoading(false)
                //     toast.error("Some error occured while registering") 
                //     return
                // }
                toast.success("registration complete !")
                    setLoading(false)
                    nav('/verifyEmail')
            }else{
                toast.error(res?.Err)
                setLoading(false)
            }
        } catch (error) {
            console.log(error)
        }
    }

  return (
    <div className='signuptalent-main'>
        <div className="sut-form-cont">
            <p className="sut-fc-title">
                Sign up for Job Seekers
            </p>
            <p className="sut-fc-text">
            Welcome to matcha, your partner for finding the job and accelerating your career, Fill in the details below to get started:
            </p>
            <input 
                type="text" 
                className='sut-fc-inp'
                value={data?.fname}
                onChange={(e)=>setData({...data,fname:e.target.value})}
                placeholder='First Name'
            />
            <input 
                type="text" 
                className='sut-fc-inp'
                value={data?.lname}
                onChange={(e)=>setData({...data,lname:e.target.value})}
                placeholder='Last Name'
            />
            <input 
                type="email" 
                className='sut-fc-inp'
                value={data?.email}
                onChange={(e)=>setData({...data,email:e.target.value})}
                placeholder='Email'
            />
            <div className="sut-fc-checkcont">
                <input 
                    type="checkbox"
                    className='sut-fc-checkbox'
                    checked={checked}
                    onChange={(e)=>setChecked(e.target.checked)}
                />
                <p className="sut-fc-checktext">
                    By signing up are agreeing to our
                    <em onClick={()=>{
                        window.open('http://localhost:3000/terms','blank')
                    }}>{" Terms and Conditions "}</em> and
                     <em onClick={()=>{
                        window.open('http://localhost:3000/privacyPolicy','blank')
                    }}>{" Privacy Policy"}</em>
                </p>
            </div>
            <div className="sut-fc-btncont">
                <button className='sut-fc-btn' onClick={register}>
                    Sign up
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
          <Loader/>
        </ReactModal>
    </div>
  )
}

export default SignUpTalent
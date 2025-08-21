import React, { useState } from 'react'
import './signUpComp.css'
import { useDispatch, useSelector } from 'react-redux'
import ReactModal from 'react-modal'
import Loader from '../reusables/loader/Loader'
import { updateTemp } from '../../redux/temp/tempSlice'
import toast from 'react-hot-toast'
import axios from 'axios'
import { Principal } from '@dfinity/principal'
import { node_url } from '../../../../../development.config'

const SignUpComp = ({nav}) => {
    const [loading,setLoading]=useState(false)
    const [checked,setChecked]=useState(false)
    const [data,setData]=useState({
        fname:"",
        lname:"",
        email:"",
        company:"",
        website:""
    })
    const dispatch=useDispatch()
    const actor=useSelector(state=>state.actor.value)
    const auth=useSelector(state=>state.auth.value)

    async function register(){
        if(data.email=="" || data.company=="" || data.website==""){
            toast.error("Please do not leave any fields empty !")
            return
        }
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const websitePattern = /^(https?:\/\/)?(www\.)?[a-zA-Z0-9-]+(\.[a-z]{2,})(\/[^\s]*)?$/;
        if(!emailPattern.test(data.email)){
            toast.error("Please enter a valid email")
            return
        }
        if(!websitePattern.test(data.website)){
            toast.error("Please enter a valid website link")
            return
        }
        if(!checked){
            toast.error("Please agree to our policies")
            return 
        }
        try {
            setLoading(true)
            const res=await actor?.register_company(data?.company,data?.email,data?.website)
            console.log(res)
            if(res!=null & res?.Ok!=undefined){
                // const node_res=await axios.post(`${node_url}/api/users/register`,{
                //     email:data?.email,
                //     user_id:`c_${auth?.principal}`,
                //     is_comp:true,
                //     name:data?.company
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
                return
            }else{
                toast.error(res?.Err)
                setLoading(false)
            }
        } catch (error) {
            toast.error("some error occured while registering")
            setLoading(false)
            console.log(error)
        }
    }

  return (
    <div className='signupcomp-main'>
        <div className="sup-form-cont">
            <p className="sup-fc-title">
                Sign up for Companies
            </p>
            <p className="sup-fc-text">
            Welcome to matcha, your partner for finding the finest talent, Fill in the details below to get started:
            </p>
            {/*<input 
                type="text" 
                className='sup-fc-inp'
                value={data?.fname}
                onChange={(e)=>setData({...data,fname:e.target.value})}
                placeholder='First Name'
            />
            <input 
                type="text" 
                className='sup-fc-inp'
                value={data?.lname}
                onChange={(e)=>setData({...data,lname:e.target.value})}
                placeholder='Last Name'
            />*/}
            <input 
                type="email" 
                className='sup-fc-inp'
                value={data?.email}
                onChange={(e)=>setData({...data,email:e.target.value})}
                placeholder='Email'
            />
            <input 
                type="text" 
                className='sup-fc-inp'
                value={data?.company}
                onChange={(e)=>setData({...data,company:e.target.value})}
                placeholder='Company'
            />
            <input 
                type="text" 
                className='sup-fc-inp'
                value={data?.website}
                onChange={(e)=>setData({...data,website:e.target.value})}
                placeholder='Website'
            />
            <div className="sup-fc-checkcont">
                <input 
                    type="checkbox"
                    className='sup-fc-checkbox'
                    checked={checked}
                    onChange={(e)=>setChecked(e.target.checked)}
                />
                <p className="sup-fc-checktext">
                    By signing up are agreeing to our
                    <em onClick={()=>{
                        window.open('http://localhost:3000/terms','blank')
                    }}>{" Terms and Conditions "}</em> and
                     <em onClick={()=>{
                        window.open('http://localhost:3000/privacyPolicy','blank')
                    }}>{" Privacy Policy"}</em>
                </p>
            </div>
            <div className="sup-fc-btncont">
                <button className='sup-fc-btn' onClick={register}>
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

export default SignUpComp
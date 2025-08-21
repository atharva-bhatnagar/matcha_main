import React, { useState } from 'react'
import Footer from '../components/reusables/footer/Footer'
import Features from '../components/home/Features/Features'
import UserTypes from '../components/home/UserTypes/UserTypes'
import About from '../components/home/about/About'
import SpecialBounties from '../components/home/SpecialBounties/SpecialBounties'
import Hero from '../components/home/hero/Hero'
import Navbar from '../components/reusables/navbar/Navbar'
import { useNavigate } from 'react-router-dom'
import ConnectModal from '../components/home/connectModal/ConnectModal'
import ReactModal from 'react-modal'
import { AuthClient } from '@dfinity/auth-client'
import toast from 'react-hot-toast'
import { useDispatch } from 'react-redux'
import { updateActor } from '../redux/actor/actorSlice'
import { updateAuth } from '../redux/auth/authSlice'
import { canisterId, createActor } from '../../../declarations/caffeine_backend'
import { updateUser } from '../redux/user/userSlice'
import ContactSupportTag from '../components/reusables/ContactSupportTag'
import axios from 'axios'
import { node_url } from '../../../../development.config'
import { Principal } from '@dfinity/principal'
import { updateChat } from '../redux/chat/chatSlice'

const Home = () => {
  const nav=useNavigate()
  const [connectModal,openConnectModal]=useState(false)
  const dispatch=useDispatch()
  const [userType,setUserType]=useState(1)

  async function loginC(){
    try {
      const authClient = await AuthClient.create();

      await authClient.login({
                identityProvider: process.env.DFX_NETWORK === "ic"
                    ? "https://identity.ic0.app/"
                    : `http://rdmx6-jaaaa-aaaaa-aaadq-cai.localhost:4943`,
                onError: (error) => console.log(error),
                onSuccess: async() => {
                  openConnectModal(false)
                  console.log(authClient.getIdentity().getPrincipal())
                  toast.success(`company : ${authClient.getIdentity().getPrincipal().toString()}`)
                  dispatch(updateAuth({
                    principal:authClient.getIdentity().getPrincipal().toString(),
                    loggedIn:true
                  }))
                 
                  let backendActor=createActor(canisterId,{
                    agentOptions:{
                      identity:authClient.getIdentity()
                    }
                  })
                  dispatch(updateActor(backendActor))
                  console.log(backendActor)
                  let userData=await backendActor.get_company()
                  console.log("company data at company login",userData)
                  if(userData?.Ok!=undefined){
                    let user={
                      ...userData.Ok,
                      // tag:Object.keys(userData?.Ok?.tag)[0],
                      user_type:"c"
                    }
                    dispatch(updateUser(user))
                    let user_id=`c_${authClient.getIdentity().getPrincipal().toString()}`
                    let userRes=await axios.get(`${node_url}/api/users/${user_id}`)
                    if(userRes?.data?.verified){
                      if(user?.subs?.length==0){
                        nav('/companySubscription')
                      }else if(user?.phone?.length==0){
                        nav('/companyProfileEdit')
                      }else{
                      let id=`c_${Principal.fromText(authClient.getIdentity().getPrincipal().toString())}`

                        let chatRes=await axios.get(`${node_url}/api/chats/${id}`)
                        console.log("get chats unread : ",chatRes?.data)
                        if(chatRes?.data?.length>0){
                          let items=chatRes?.data
                          let unread=0
                          for(let i=0;i<items?.length;i++){
                            if(items[i]?.unread>0){
                              unread+=1
                            }
                          }
                          dispatch(updateChat(unread))
                        }
                        nav('/companyJobs')

                      }
                    }else{
                      nav('/verifyEmail')
                    }

                  }else{
                      nav('/companySignup')
                  }
                },
      });



    } catch (error) {
        reject(error);
    }
}

async function loginT(){
  try {
    const authClient = await AuthClient.create();

    await authClient.login({
              identityProvider: process.env.DFX_NETWORK === "ic"
                  ? "https://identity.ic0.app/"
                  : `http://rdmx6-jaaaa-aaaaa-aaadq-cai.localhost:4943`,
              onError: (error) => console.log(error),
              onSuccess: async() => {
                openConnectModal(false)
                console.log(authClient.getIdentity().getPrincipal())
                toast.success(`talent : ${authClient.getIdentity().getPrincipal().toString()}`)
                dispatch(updateAuth({
                  principal:authClient.getIdentity().getPrincipal().toString(),
                  loggedIn:true
                }))
                let backendActor=createActor(canisterId,{
                  agentOptions:{
                    identity:authClient.getIdentity()
                  }
                })
                dispatch(updateActor(backendActor))
                console.log(backendActor)
                let userData=await backendActor.get_talent()
                console.log("user data at talent login",userData)
                if(userData?.Ok!=undefined){
                  let user={
                    ...userData.Ok,
                    user_type:"t"
                  }
                  dispatch(updateUser(user))
                  let user_id=`t_${authClient.getIdentity().getPrincipal().toString()}`
                    let userRes=await axios.get(`${node_url}/api/users/${user_id}`)
                    if(userRes?.data?.verified){
                      if(user?.subs?.length==0){
                        nav('/talentSubscription')
                      }else if(user?.phone?.length==0){
                        nav('/talentProfileEdit')
                      }else{
                        let id=`t_${Principal.fromText(authClient.getIdentity().getPrincipal().toString())}`

                        let chatRes=await axios.get(`${node_url}/api/chats/${id}`)
                        console.log("get chats unread : ",chatRes?.data)
                        if(chatRes?.data?.length>0){
                          let items=chatRes?.data
                          let unread=0
                          for(let i=0;i<items?.length;i++){
                            if(items[i]?.unread>0){
                              unread+=1
                            }
                          }
                          dispatch(updateChat(unread))
                        }
                        nav('/talentApplications')
                      }
                    }else{

                      nav('/verifyEmail')
                    }
                    


                }else{
                  dispatch(updateUser({user_type:"c"}))

                  nav('/talentSignup')
                }
              },
    });



  } catch (error) {
      reject(error);
  }
}

  return (
    <div className='home-page'>
      <Navbar 
        nav={nav} 
        openConnect={openConnectModal}
        setUserType={setUserType}
      />
      <Hero 
        nav={nav} 
        openConnect={openConnectModal}
        setUserType={setUserType}/>
      {/* <About/> */}
      {/* <Features/> */}
      <SpecialBounties nav={nav}/>
      <Footer nav={nav}/>
      <ReactModal
          isOpen={connectModal}
          className='modal'
          ariaHideApp={false}
          style={{ 
              overlay: { backdropFilter: 'blur(3px)' , zIndex:50, backgroundColor:'rbg(0,0,0,0%)'}, 
          }}
        >
          <ConnectModal 
            openModal={openConnectModal} 
            loginC={loginC} 
            loginT={loginT}
            userType={userType}
          />
        </ReactModal>
        <img 
          src="bg_circle.png" 
          alt="macha circle" 
          className="home-grad1" 
        />
        <img 
          src="bg_circle.png" 
          alt="macha circle" 
          className="home-grad2" 
        />
        <ContactSupportTag nav={nav}/>
    </div>
  )
}

export default Home
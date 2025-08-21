import React, { useEffect, useState } from 'react'
import './navbar.css'
import { FaRegBell } from "react-icons/fa";
import ReactModal from 'react-modal';
// import NotificationModal from './notificationModal/NotificationModal';
import { useDispatch, useSelector } from 'react-redux';
import { updateActor } from '../../../redux/actor/actorSlice';
import { updateUser } from '../../../redux/user/userSlice';
import { updateAuth } from '../../../redux/auth/authSlice';
import { AuthClient } from '@dfinity/auth-client';
import toast from 'react-hot-toast';
import { caffeine_backend,canisterId,createActor } from '../../../../../declarations/caffeine_backend';
import { canisterId as IcpCanisterID,createActor as createIcpActor } from '../../../../../declarations/ledger/icp';
import { canisterId as BtcCanisterID,createActor as createBtcActor } from '../../../../../declarations/ledger/btc';
import { canisterId as UsdcCanisterID,createActor as createUsdcActor } from '../../../../../declarations/ledger/usdc';
import ConnectModal from '../../home/connectModal/ConnectModal';
import axios from 'axios';
import { Principal } from '@dfinity/principal';
import { updateChat } from '../../../redux/chat/chatSlice';
import { node_url } from '../../../../../../development.config';
import { updateLedger } from '../../../redux/ledger/ledgerSlice';
import {BucketCanister,Uploader} from '@ldclabs/ic_oss_ts'
import { createAgent } from '@dfinity/utils';
import { updateBucket } from '../../../redux/bucket/bucketSlice';
import { HttpAgent } from '@dfinity/agent';

const Navbar = ({nav=()=>{}}) => {
  const [connected,setConnected]=useState(false)
  const [notifyModal,openNotifyModal]=useState(false)
  const auth=useSelector(state=>state.auth.value)
  const user=useSelector(state=>state.user.value)
  const [openProfileMenu,setOpenProfileMenu]=useState(false)
  const [connectModal,openConnectModal]=useState(false)
  const dispatch=useDispatch()
  const [userType,setUserType]=useState(1)
  const chat=useSelector(state=>state.chat.value)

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
                    let icpActor=createIcpActor(IcpCanisterID,{
                      agentOptions:{
                        identity:authClient.getIdentity()
                      }
                    })
                    let btcActor=createBtcActor(BtcCanisterID,{
                      agentOptions:{
                        identity:authClient.getIdentity()
                      }
                    })
                    let usdcActor=createUsdcActor(UsdcCanisterID,{
                      agentOptions:{
                        identity:authClient.getIdentity()
                      }
                    })
                    dispatch(updateLedger({
                      icp_ledger:icpActor,
                      btc_ledger:btcActor,
                      usdc_ledger:usdcActor
                    }))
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
                      // let user_id=`c_${authClient.getIdentity().getPrincipal().toString()}`
                      // let userRes=await axios.get(`${node_url}/api/users/${user_id}`)
                      if(user?.email_verified){
                        if(user?.subs?.length==0){
                          nav('/companySubscription')
                        }else if(user?.phone?.length==0){
                          nav('/companyProfileEdit')
                        }else{
                        // let id=`c_${Principal.fromText(authClient.getIdentity().getPrincipal().toString())}`

                        //   let chatRes=await axios.get(`${node_url}/api/chats/${id}`)
                        //   console.log("get chats unread : ",chatRes?.data)
                        //   if(chatRes?.data?.length>0){
                        //     let items=chatRes?.data
                        //     let unread=0
                        //     for(let i=0;i<items?.length;i++){
                        //       if(items[i]?.unread>0){
                        //         unread+=1
                        //       }
                        //     }
                        //     dispatch(updateChat(unread))
                        //   }
                          const res=await backendActor.get_chats("c") 
                          console.log(res)
                          let unread=0
                          for(let i=0;i<res?.length;i++){
                            const readRes=await backendActor.get_unread(res?.[i]?.id,"c")
                            if(readRes>0){
                              unread+=1
                            }
                          }
                          dispatch(updateChat(unread))
                          nav('/dash1')

                        }
                      }else{
                        nav('/verifyEmail')
                      }

                    }else{
                      dispatch(updateUser({user_type:"c"}))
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
                  let icpActor=createIcpActor(IcpCanisterID,{
                    agentOptions:{
                      identity:authClient.getIdentity()
                    }
                  })
                  let btcActor=createBtcActor(BtcCanisterID,{
                    agentOptions:{
                      identity:authClient.getIdentity()
                    }
                  })
                  let usdcActor=createUsdcActor(UsdcCanisterID,{
                    agentOptions:{
                      identity:authClient.getIdentity()
                    }
                  })
                  dispatch(updateLedger({
                    icp_ledger:icpActor,
                    btc_ledger:btcActor,
                    usdc_ledger:usdcActor
                  }))
                  const agent=new HttpAgent({
                    identity:authClient.getIdentity(),
                    canisterId:canisterId,
                    verifyQuerySignatures:true,
                    host:'http://127.0.0.1:4943'
                  })
                  agent.fetchRootKey().catch((err) => {
                    console.warn(
                      "Unable to fetch root key. Check to ensure that your local replica is running"
                    );
                    console.error(err);
                  });
                  let bucketActor=BucketCanister.create({
                    agent,
                    canisterId: canisterId,
                  })
                  dispatch(updateBucket(
                    bucketActor
                  ))
                  // console.log('Bucket info:\n', await bucketActor.getBucketInfo())
                  // console.log('Bucket files in root folder:\n', await bucketActor.listFiles(0))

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
                    // let user_id=`t_${authClient.getIdentity().getPrincipal().toString()}`
                    //   let userRes=await axios.get(`${node_url}/api/users/${user_id}`)
                      if(user?.email_verified){
                        if(user?.subs?.length==0){
                          nav('/talentSubscription')
                        }else if(user?.phone?.length==0){
                          nav('/talentProfileEdit')
                        }else{
                          // let id=`t_${Principal.fromText(authClient.getIdentity().getPrincipal().toString())}`

                          // let chatRes=await axios.get(`${node_url}/api/chats/${id}`)
                          // console.log("get chats unread : ",chatRes?.data)
                          // if(chatRes?.data?.length>0){
                          //   let items=chatRes?.data
                          //   let unread=0
                          //   for(let i=0;i<items?.length;i++){
                          //     if(items[i]?.unread>0){
                          //       unread+=1
                          //     }
                          //   }
                          //   dispatch(updateChat(unread))
                          // }
                          const res=await backendActor.get_chats("t") 
                          console.log(res)
                          let unread=0
                          for(let i=0;i<res?.length;i++){
                            const readRes=await backendActor.get_unread(res?.[i]?.id,"t")
                            if(readRes>0){
                              unread+=1
                            }
                          }
                          dispatch(updateChat(unread))
                          nav('/dash2')
                        }
                      }else{
                        nav('/verifyEmail')
                      }
                      


                  }else{
                    nav('/talentSignup')
                  }
                },
      });



    } catch (error) {
        reject(error);
    }
}
  
  useEffect(()=>{
    console.log(user)
  },[])

  const logout=async()=>{
    const authClient = await AuthClient.create();
    await authClient.logout()
    dispatch(updateActor(caffeine_backend))
    dispatch(updateUser({}))
    dispatch(updateAuth({
      principal:"",
      loggedIn:false
    }))
    nav('/')
  }

  return (
    <div className='navbar'>       
        <img onClick={()=>nav('/')} src='matchaLogo.png' alt='omrulancer logo' className="navbar-logo"/>
        <div className="navbar-linkcont">
          <p className='nav-link' onClick={()=>nav('/')}>
            Home
          </p>
          <p className='nav-link' onClick={()=>nav('/about')}>
            About
          </p>
          <p className='nav-link' onClick={()=>nav('/jobs')}>
            Jobs
          </p>
          <p className='nav-link' onClick={()=>nav('/companies')}>
            Companies
          </p>
          <p className='nav-link' onClick={()=>nav('/talents')}>
            Talent
          </p>
          {
            auth?.loggedIn?
            <div className="nav-btn-cont">
              <div className="relative">
                <img 
                  className='nav-btn-img' 
                  src={(user?.img?.length==0 || user?.img==undefined)?"emptyProfile.jpg":user?.img?.[0]} 
                  alt="profile" 
                  onClick={()=>setOpenProfileMenu(!openProfileMenu)}
                />
                {
                  chat>0?
                  <p className="nav-unread">
                    {chat}
                  </p>
                  :
                  <></>
                }
              </div>
              
              <button className="nav-btn" onClick={logout}>
                Sign Out
              </button>
              
              <div 
                className={openProfileMenu?"nav-profile-menu-cont":"nav-profile-menu-cont hidden"}
              >
                <p className="nav-profile-menu-item" onClick={()=>{
                  if(user?.user_type=="t"){
                    nav('/talentApplications')
                  }else{
                    nav('/companyJobs')
                  }
                }}>
                  {user?.user_type=="t"?"Applications":"Job Listings"}
                </p>
                
                <div className="nav-profile-menu-item" onClick={()=>nav('/talentMessages')}>
                  {/* {chat>0?`Messages(${chat})`:`Messages`} */}
                  Messages <p>{chat>0?`(${chat})`:""}</p>
                </div>
                <p className="nav-profile-menu-item" onClick={()=>{
                  if(user?.user_type=="t"){
                    nav('/talentSubscription')
                  }else{
                    nav('/companySubscription')
                  }
                }}>
                  Subscription
                </p>
                <p className="nav-profile-menu-item" onClick={()=>{
                  if(user?.user_type=="t"){
                    nav('/talentProfileUpdate')
                  }else{
                    nav('/companyProfileUpdate')
                  }
                }}>
                  Update Profile
                </p>
                <p className="nav-profile-menu-item" onClick={()=>{
                  if(user?.user_type=="t"){
                    nav('/dash2')
                  }else{
                    nav('/dash1')
                  }
                }}>
                  Settings
                </p>
              </div>
            </div>
            :

            <div className="nav-btn-cont">
              <button className='nav-btn' onClick={()=>{
                setUserType(1)
                openConnectModal(true)
              }}>
                Post Job
              </button>
              <button className='nav-btn' onClick={()=>{
                setUserType(2)
                openConnectModal(true)
              }}>
                Sign In
              </button>
            </div>
          }

        </div>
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
      </div>
  )
}

export default Navbar
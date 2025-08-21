import { AuthClient } from '@dfinity/auth-client';
import React, { useState } from 'react'
import toast from 'react-hot-toast';
import { canisterId, createActor } from '../../../../declarations/caffeine_backend';
import { useDispatch } from 'react-redux';
import { updateActor } from '../../redux/actor/actorSlice';
import { updateAdmin } from '../../redux/admin/adminSlice';
import './adminLogin.css'
import { useNavigate } from 'react-router-dom';

const AdminLogin = () => {

    const [principal,setPrincipal]=useState("")
    const dispatch=useDispatch()
    const nav=useNavigate()
    
    async function login(){
        try {
            setPrincipal("")
          const authClient = await AuthClient.create();
  
          await authClient.login({
                    identityProvider: process.env.DFX_NETWORK === "ic"
                        ? "https://identity.ic0.app/"
                        : `http://rdmx6-jaaaa-aaaaa-aaadq-cai.localhost:4943`,
                    onError: (error) => console.log(error),
                    onSuccess: async ()=>{
                        // toast.success("Connected")
                        let backendActor=createActor(canisterId,{
                            agentOptions:{
                              identity:authClient.getIdentity()
                            }
                        })
                        dispatch(updateActor(backendActor))
                        
                        let isAdmin=await backendActor.check_admin();
                        if(isAdmin){
                            dispatch(updateAdmin({
                                principal:authClient.getIdentity().getPrincipal().toString(),
                                loggedIn:true
                              }))
                            nav('/adminDash')
                        }else{
                            toast.error("You're not an admin")
                            setPrincipal(authClient.getIdentity().getPrincipal().toString())
                        }
                    }
          });
  
  
  
        } catch (error) {
            reject(error);
        }
    }

  return (
    <div className='admin-login-page'>
        <div className="alp-box">
            <p className="alp-box-title">
                Authenticate as admin
            </p>
            <button className="alp-box-btn" onClick={login}>
                Connect
            </button>
            {
                principal==""?
                <></>
                :
                <p className="alp-box-text">
                    {`Copy and share to get admin access : ${principal}`}
                </p>
            }
        </div>
    </div>
  )
}

export default AdminLogin
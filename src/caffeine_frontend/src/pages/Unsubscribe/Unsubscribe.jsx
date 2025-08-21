import React, { useEffect, useState } from 'react'
import './unsubscribe.css'
import Loader from '../../components/reusables/loader/Loader'
import ReactModal from 'react-modal'
import { caffeine_backend } from '../../../../declarations/caffeine_backend'
import toast from 'react-hot-toast'

const Unsubscribe = () => {
  const [confirmed,setConfirmed]=useState(false)
  const [loading,setLoading]=useState(false)

  function isAgentCertError(error) {
    return (
      error?.message?.includes("Signature verification failed") ||
      error?.toString()?.includes("Invalid certificate")
    );
  }

  async function unsubscribe(){
    try {
      const params = new URLSearchParams(location.search);
      const paramId=params.get("id")
      const paramCode=params.get("code")
      setLoading(true)
      const res=await caffeine_backend.unsubscribe_email(paramId,paramCode);
      console.log(res)
      if(res!=null && res?.Ok!=undefined){
        setLoading(false)
        setConfirmed(true)
      }else{
        toast.error(res?.Err)
        setLoading(false)
      }
    } catch (error) {
      if(isAgentCertError(error)){
          setTimeout(() => {
              setLoading(false)
          }, 2000);
          return
      }
      setLoading(false)
      toast.error("Please try again")
      console.log(error)
      }
  }

  useEffect(()=>{
    const params = new URLSearchParams(location.search);
    const paramId=params.get("id")
    const paramCode=params.get("code")
    console.log("params",paramId,paramCode)
  },[])
  
  return (
    <div className='flex flex-col items-center justify-center bg-white-bg min-h-screen max-w-screen'>
      <div className="flex flex-col bg-white-normal py-6 px-6 items-start max-w-[500px] rounded-xl border-[1px] border-black-normal">
        <p className="text-xl font-semibold mb-3">
          Unsubsribe from Matcha Emails
        </p>
        {
          confirmed?
          <>
            <p className="text-lg  mb-6">
              You have unsubscribed from Matcha emails. You can now close this tab.
            </p>
          </>
          :
          <>
            <p className="text-lg  mb-6">
              Are you sure you want to unsubscribe from future emails from <em className='text-blue-royal'>hello@matchatalent.io</em>? Please confirm below.
            </p>
            <button 
              className='bg-blue-royal text-white-normal font-semibold py-2 px-5 rounded-full text-lg'
              onClick={unsubscribe}
            >
              Confirm
            </button>
          </>
        }
        
      </div>
      <ReactModal
          isOpen={loading}
          className='modal'
          ariaHideApp={false}
          style={{ 
              overlay: { backdropFilter: 'blur(3px)' , zIndex:50, backgroundColor:'rbg(0,0,0,0%)',overflowY:'auto',scrollbarWidth:'none'}, 
          }}
        >
          <Loader
          />
        </ReactModal>
    </div>
  )
}

export default Unsubscribe
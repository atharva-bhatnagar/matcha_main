import React, { useState } from 'react'
// import './jobMessageModal.css'
import { useSelector } from 'react-redux'
import { RxCross1 } from 'react-icons/rx'
import toast from 'react-hot-toast'
// import axios from 'axios'
// import { Principal } from '@dfinity/principal'
// import { node_url } from '../../../../../../development.config'

const ApplicationMessageModal = ({openModal,setLoading,item,closeParent}) => {
    const auth=useSelector(state=>state.auth.value)
    const job=useSelector(state=>state.job.value)
    const actor=useSelector(state=>state.actor.value)
    const [message,setMessage]=useState("")

    async function startChat(){
        try {
            setLoading(true)
            // const res=await axios.post(`${node_url}/api/chats/start`,{
            //     from:`t_${Principal.fromText(auth?.principal)}`,
            //     to:`c_${job?.comp_id}`,
            //     message:message
            // })
            const res=await actor.create_chat_by_company(item?.talent_id,message)
            console.log("create chat res : ",res)
            if(res!=null && res?.Ok!=undefined){
                toast.success("Message sent to the talent")
                setLoading(false)
                setMessage("")
                openModal(false)
                closeParent(false)
            }else{
                setLoading(false)
                toast.error(res?.Err) 
                return
            }
        } catch (error) {
            setLoading(false)
            toast.error("Some error occured while sending the message")
            console.log(error)
        }
    }

  return (
    <div className='jmm-main'>
        <p className="jmmm-title">
            Start a conversation
        </p>
        <RxCross1 className='jmmm-cross' onClick={()=>openModal(false)}/>
        <div className="jmmm-fc-compdesc">
                <p className="jmmm-fc-label">
                    Message {`( ${message.length} / 200 )`}
                </p>
                <textarea 
                    rows={8}
                    value={message}
                    onChange={(e)=>{
                        if(e.target.value.length>200){
                            return
                        }
                        setMessage(e.target.value)
                    }}
                    className={"epc-fc-textarea"} 
                /> 
        </div>
        <button  className='jmmm-btn' onClick={startChat}>Send Message</button>

    </div>
  )
}

export default ApplicationMessageModal
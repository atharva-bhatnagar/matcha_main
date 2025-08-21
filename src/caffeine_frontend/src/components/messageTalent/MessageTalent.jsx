import React, { useEffect, useRef, useState } from 'react'
import './messageTalent.css'
import { MdForwardToInbox } from "react-icons/md";
import { CiMail } from "react-icons/ci";
import { IoArrowBack } from "react-icons/io5";
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import axios from 'axios';
import { Principal } from '@dfinity/principal';
import { IoIosSend } from "react-icons/io";
import ReactModal from 'react-modal';
import Loader from '../reusables/loader/Loader';
import { updateChat } from '../../redux/chat/chatSlice';
import { node_url } from '../../../../../development.config';

const MessageTalent = ({nav}) => {
    const [tab,setTab]=useState([1,1])

    const [chats,setChats]=useState([])
    const auth=useSelector(state=>state.auth.value)
    const user=useSelector(state=>state.user.value)
    const actor=useSelector(state=>state.actor.value)
    const [selectedChat,setSelectedChat]=useState({}||chats[0])
    const [userId,setUserId]=useState("")
    const [typeMes,setTypeMes]=useState("")
    const [unreadCount,setUnreadCount]=useState(0)
    const [loading,setLoading]=useState(false)
    const chatRef=useRef()
    const dispatch=useDispatch()

    async function getChats() {
        try {
            setLoading(true)
            let id=user?.user_type=="c"?`c_${Principal.fromText(auth.principal)}`:`t_${Principal.fromText(auth.principal)}`
            console.log(id,"id",user?.user_type)
            setUserId(id)
            const res=await actor.get_chats(user?.user_type)
            console.log("chat ids : ",res)
            if(res?.length>0){
                let new_arr=[]
                let unread=0
                for(let i=0;i<res?.length;i++){
                    const messRes=await actor.get_chat_messages(res?.[i]?.id,user?.user_type)
                    console.log("chat messages : ",messRes)
                    if(messRes?.unread>0){
                        unread+=1
                    }
                    let otherUserId=""
                    if(res?.[i]?.user1==id){
                        otherUserId=res?.[i]?.user2
                    }else{
                        otherUserId=res?.[i]?.user1
                    }
                    if(otherUserId?.[0]=="c"){
                        const comp_res=await actor.get_company_by_principal(Principal.fromText(otherUserId?.slice(2)))
                        console.log(comp_res,"comp_res")
                        if(comp_res!=null && comp_res?.Ok!=undefined){
                            new_arr.push({
                                messages:messRes?.messages,
                                comp_data:comp_res?.Ok,
                                chat_type:"c",
                                chat_id:res?.[i]?.id,
                                unread:messRes?.unread
                            })
                        }
                    }else{
                        const comp_res=await actor.get_talent_by_principal(Principal.fromText(otherUserId.slice(2)))
                        console.log(comp_res,"comp_res")
                        if(comp_res!=null && comp_res?.Ok!=undefined){
                            new_arr.push({
                                messages:messRes?.messages,
                                comp_data:comp_res?.Ok,
                                chat_type:"t",
                                chat_id:res?.[i]?.id,
                                unread:messRes?.unread
                            })
                        }
                    }
                }
                console.log(new_arr)
                setChats(new_arr)
                setUnreadCount(unread)
                dispatch(updateChat(unread))
                if(new_arr?.length>0){
                    setSelectedChat(new_arr[0])
                }
            }
            setLoading(false)
            // const res=await axios.get(`${node_url}/api/chats/${id}`)
            // console.log("get chats : ",res?.data)
            // if(res?.data?.length>0){
            //     let items=res?.data
            //     let new_arr=[]
            //     let unread=0
            //     for(let i=0;i<items?.length;i++){
            //         if(items[i]?.unread>0){
            //             unread+=1
            //         }
            //         if(items[i]?.with?.[0]=="c"){
            //             const comp_res=await actor.get_company_by_principal(Principal.fromText(items[i]?.with?.slice(2)))
            //             console.log(comp_res,"comp_res")
            //             if(comp_res!=null && comp_res?.Ok!=undefined){
            //                 new_arr.push({...items[i],comp_data:comp_res?.Ok,chat_type:"c"})
            //             }
            //         }else{
            //             const comp_res=await actor.get_talent_by_principal(Principal.fromText(items[i]?.with?.slice(2)))
            //             console.log(comp_res,"comp_res")
            //             if(comp_res!=null && comp_res?.Ok!=undefined){
            //                 new_arr.push({...items[i],comp_data:comp_res?.Ok,chat_type:"t"})
            //             }
            //         }
                    
            //     }
            //     console.log(new_arr)
            //     setChats(new_arr)
            //     setUnreadCount(unread)
            //     dispatch(updateChat(unread))

            //     if(new_arr?.length>0){
            //         setSelectedChat(new_arr[0])
            //     }
            // }
        } catch (error) {
            setLoading(false)
            console.log(error)
            toast.error("Unable to fetch chats")
        }
    }

    async function sendMessage(){
        try {
            setLoading(true)
            // const res=await axios.post(`${node_url}/api/chats/send`,{
            //     sender:userId,
            //     chat_id:selectedChat?.chat_id,
            //     text:typeMes
            // })
            const res=await actor?.send_message(
                selectedChat?.chat_id,
                typeMes,
                user?.user_type
            )
            console.log(res)
            if(res!=null && res?.Ok!=undefined){
                setTypeMes("")
                getChats()
            }
            // let new_arr=[]
            // let unread=0

            // console.log(res)
            // if(res?.status!=404 && res?.status!=500){
            //     for(let i=0;i<chats?.length;i++){
            //         if(chats[i]?.chat_id==res?.data?._id){
            //             new_arr.push({...res?.data,comp_data:chats[i].comp_data,chat_type:chats[i].chat_type,chat_id:res?.data?._id,unread:0})
            //         }else{
            //             if(chats[i]?.unread>0){
            //                 unread+=1
            //             }
            //             new_arr.push(chats[i])
            //         }

            //     }
            // }
            // setTypeMes("")
            // setUnreadCount(unread)
            // dispatch(updateChat(unread))
            // setLoading(false)
            // console.log("new_arr send ", new_arr)
            // setChats(new_arr)
            // if(new_arr?.length>0){
            //     setSelectedChat(new_arr[0])
            // }
        } catch (error) {
            console.log(error)
            setLoading(false)
            toast.error("Unable to send messages")
        }
    }

    useEffect(()=>{
        if(auth?.principal==""){
            nav('/')
        }
        getChats()
    },[])
    useEffect(()=>{
        if (chatRef.current) {
            chatRef.current.scrollTop = chatRef.current.scrollHeight;
          }
    },[chats])

  return (
    <div className='message-talent-main'>
        <div className="mtm-cont">
            <p className="mtm-title">
                Messages ({unreadCount})
            </p>
            <div className="mtm-hr">
                a
            </div>
            <div className="mtm-body">
                <div className="mtm-chatCont">
                    {
                        chats?.length>0?
                        chats?.map((chat)=>(
                            <div 
                                className={selectedChat?.chat_id==chat?.chat_id?"mtm-chatCard border-black-normal":"mtm-chatCard"}
                                onClick={()=>{
                                    setSelectedChat(chat)
                                    setTypeMes("")
                                }}
                            >
                                <img src={chat?.comp_data?.img?.[0]} alt="chat" className="mtm-chatLogo" />
                                <p className="mtm-chatTitle">
                                    {chat?.chat_type=="c"?chat?.comp_data?.name:`${chat?.comp_data?.fname} ${chat?.comp_data?.lname}`}
                                </p>
                                {
                                    chat?.unread>0?
                                    <p className="mtm-unreadCount">
                                        {chat?.unread}
                                    </p>
                                    :
                                    <></>
                                }
                            </div>
                        ))
                        :
                        <p className='mtm-emptyChat'>
                            No chats to show
                        </p>
                    }
                </div>
                <div className={chats?.length>0?"mtm-messageCont":""}>
                    {
                        chats?.length>0?
                        <>
                        <div className="mtm-mc-header">
                            <img 
                                src={selectedChat?.comp_data?.img?.[0]} 
                                alt="chat" 
                                className="mtm-mc-headerImg" 
                            />
                            <p className="mtm-mc-headerText">
                                {
                                    selectedChat?.chat_type=="c"?selectedChat?.comp_data?.name:`${selectedChat?.comp_data?.fname} ${selectedChat?.comp_data?.lname}`
                                }
                            </p>
                        </div>
                        <div className="mtm-mc-messageList" ref={chatRef} style={{scrollbarWidth:'thin'}}>
                            {
                                selectedChat?.messages?.map((message)=>(
                                    <div className={(message?.sender==userId)?"mtm-mc-ml-right":"mtm-mc-ml-left"}>
                                        <img 
                                            src={message?.sender==userId?user?.img?.[0]:selectedChat?.comp_data?.img?.[0]} 
                                            alt="sender" 
                                            className="mtm-mc-ml-left-img" 
                                        />
                                        <p className={(message?.sender==userId)?"mtm-mc-ml-message-r":"mtm-mc-ml-message-l"}>
                                            {message?.msg}
                                        </p>
                                    </div>
                                ))
                            }
                        </div>
                        <div className="mtm-mc-typeCont">
                            <input 
                                type="text" 
                                className='mtm-mc-typeInp'
                                value={typeMes}
                                onChange={(e)=>setTypeMes(e.target.value)}
                            />
                            <div className='mtm-mc-typeBtn' onClick={sendMessage}>
                                Send
                                <IoIosSend className='text-white-normal text-3xl ml-2'/>
                            </div>
                        </div>
                        </>
                        :
                        <></>
                    }
                    
                </div>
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



export default MessageTalent
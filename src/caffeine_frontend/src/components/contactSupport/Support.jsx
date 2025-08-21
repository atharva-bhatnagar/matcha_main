import React, { useState } from 'react'
import './support.css'
import ReactModal from 'react-modal'
import Loader from '../reusables/loader/Loader'
import toast from 'react-hot-toast'

const supp_Category=[
    "General Enquiry",
    "Business Enquiry",
    "Technical Support"
]

const Support = ({nav}) => {
    const [loading,setLoading]=useState(false)
    const [missingFields,setMissingFields]=useState([])


    const [message,setMessage]=useState({
        name:"",
        email:"",
        category:supp_Category[0],
        subject:"",
        message:""
    })

    const validateEmptyMessageData = () => {
        const emptyFields = [];
      
        Object.entries(message).forEach(([key, value]) => {
          if (
            value === "" ||                                
            (Array.isArray(value) && value.length === 0)   
          ) {
            emptyFields.push(key);
          }
        });

        console.log("empty : ",emptyFields)
        setMissingFields(emptyFields);
        return emptyFields.length === 0; 
      };

    async function submitMessage(){
        try {
            const empty=validateEmptyMessageData()

            setLoading(true)
            if(!empty){
                setLoading(false)
                toast.error("Please do not leave any fields empty")
                return
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if(!emailPattern.test(message.email)){
                setLoading(false)
                toast.error("Please enter a valid email")
                return
            }

            setTimeout(() => {
                setLoading(false)
                toast("Your query is registered")
                nav('/')
            }, 1500);

        } catch (error) {
            setLoading(false)
            toast.error("Some error ocurred")
            console.log(error)
        }
    }

  return (
    <div className='support-main'>
        <div className="supm-subcont">
            <p className="supm-sc-title">
                Contact Matcha support team
            </p>
            <p className="supm-sc-text">
                Please use the contact form to submit your enquiries.
            </p>
            <div className="supm-sc-row"> 
                <div className="supm-sc-ti-inpcont">
                    <p className="supm-sc-label">Full Name</p>
                    <input 
                        type="text" 
                        className={missingFields?.includes("name")?"supm-sc-inp border-red-600":"supm-sc-inp"}
                        value={message.name}
                        onChange={(e)=>setMessage({...message,name:e.target.value})}

                    /> 
                </div>
                <div className="supm-sc-ti-inpcont">
                    <p className="supm-sc-label">Email</p>
                    <input 
                        type="email" 
                        className={missingFields?.includes("email")?"supm-sc-inp border-red-600":"supm-sc-inp"}
                        value={message.email}
                        onChange={(e)=>setMessage({...message,email:e.target.value})}

                    /> 
                </div>
            </div>
            <div className="supm-scr-selectcont">
                    <p className="supm-sc-label">Select Category</p>
                    <select 
                        className="supm-scr-select"
                        value={message.category}
                        onChange={(e)=>setMessage({...message,category:e.target.value})}
                    >
                        {
                            supp_Category.map((item)=>(
                                <option className='supm-scr-option' value={item}>
                                    {item}
                                </option>
                            ))
                        }
                    </select>       
            </div>
            <div className="supm-sc-taglinecont">
                <p className="supm-sc-label">Subject</p>
                <input 
                    type="text"
                    className={missingFields?.includes("subject")?"supm-sc-inp border-red-600":"supm-sc-inp"} 
                    value={message.subject}
                    onChange={(e)=>setMessage({...message,subject:e.target.value})}
                /> 
            </div>
            <div className="supm-sc-desc">
                <p className="supm-sc-label">
                    Message {`( ${message.message.length} / 500 )`}
                </p>
                <textarea 
                    rows={8}
                    value={message.message}
                    onChange={(e)=>{
                        if(e.target.value.length>500){
                            return
                        }
                        setMessage({...message,message:e.target.value})
                    }}
                    className={missingFields?.includes("message")?"supm-sc-textarea border-red-600":"supm-sc-textarea" }
                /> 
            </div>
            <div className="supm-sc-btncont">
                <button className="supm-sc-btn" onClick={submitMessage}>
                    Submit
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

export default Support
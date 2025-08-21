import React, { useState } from 'react'
import './jobDetail.css'
import { useDispatch, useSelector } from 'react-redux'
import JobCard from '../reusables/JobCard/JobCard'
import toast from 'react-hot-toast'
import ReactModal from 'react-modal'
import Loader from '../reusables/loader/Loader'
import JobMessageModal from './modal/JobMessageModal'

const DetailJob = ({nav}) => {

    const job=useSelector(state=>state.job.value)
    const auth=useSelector(state=>state.auth.value)
    const user=useSelector(state=>state.user.value)
    const actor=useSelector(state=>state.actor.value)
    const [openMessage,setOpenMessage]=useState(false)

    const[loading,setLoading]=useState(false)
    const dispatch=useDispatch()

    async function apply() {
        try {

            setLoading(true)
            if(auth?.principal=="" || user?.user_type=="c"){
                toast.error("Please register as a talent to apply for the job")
                setLoading(false)
                return
            }

            const date = new Date();
            const day = String(date.getDate()).padStart(2, '0');       
            const month = String(date.getMonth() + 1).padStart(2, '0'); 
            const year = date.getFullYear();

            const new_date=`${day}/${month}/${year}`;

            const res=await actor?.apply_to_job(job?.job_id,new_date)
            console.log(res)
            if(res!=null && res?.Ok!=undefined){
                setLoading(false)
                toast.success("Your application is submitted")
                nav('/jobs')
                return
            }else{
                toast.error(res?.Err)
                setLoading(false)
            }

        } catch (error) {
            toast.error("Something went wrong,please try again")
            setLoading(false)
            console.log(error)
        }
    }
  return (
    <div className='detail-job-main'>
        <div className="djm-card-cont">
            <JobCard nav={nav} item={job}/>
        </div>
        <div className="djm-desc-cont">
            <p className="djm-dc-title">
                Job Description
            </p>
            <p className="djm-dc-hr">a</p>
            <p className="djm-dc-subtitle1">
                Summary
            </p>
            <p className="djm-dc-text">
                {job?.desc}
            {/* Mind Stream is hiring a focused and reliable team member to support key execution tasks within our digital asset operations. This is an entry-level role ideal for individuals looking to build real, hands-on experience in the crypto industry — no prior trading background required. We provide structured training and ongoing mentorship from day one. */}
            </p>
            {/* <p className="djm-dc-list-header">
            What You’ll Need:
            </p>
            <ul className='djm-dc-list-ul'>
                <li className='djm-dc-list-el'>
                Personal  (laptop, tablet, or smartphone) and stable internet
                </li>
                <li className='djm-dc-list-el'>
                Strong attention to detail and ability to follow exact instructions
                </li>
                <li className='djm-dc-list-el'>
                Independence, discipline, and personal accountability
                </li>
                <li className='djm-dc-list-el'>
                Comfort with async communication in a remote-first team
                </li>
            </ul> */}
            <p className="djm-dc-list-header">
            Key Responsibilities:

            </p>
            {/* <ul className='djm-dc-list-ul'>
                <li className='djm-dc-list-el'>
                Familiarity with crypto wallets, exchanges, or digital tools
                </li>
                <li className='djm-dc-list-el'>
                Interest in blockchain or financial systems
                </li>
                <li className='djm-dc-list-el'>
                Experience in remote or freelance work environments
                </li>
            </ul> */}
            <div className="djm-dc-text">
                {job?.key_resp}
            </div>
            {/* <p className="djm-dc-list-header">
            What You’ll Get:
            </p>
            <ul className='djm-dc-list-ul'>
                <li className='djm-dc-list-el'>
                Comprehensive onboarding and training materials
                </li>
                <li className='djm-dc-list-el'>
                Clear operational frameworks with growth potential
                </li>
                <li className='djm-dc-list-el'>
                Task-based pay with performance-based scaling
                </li>
                <li className='djm-dc-list-el'>
                Flexible working hours — fully remote
                </li>
                <li className='djm-dc-list-el'>
                Advancement pathways into analytical or senior execution roles
                </li>
            </ul> */}
            <p className="djm-dc-list-header">
            Preferred (Not Required):

            </p>
            {/* <ul className='djm-dc-list-ul'>
                <li className='djm-dc-list-el'>
                Execute digital asset tasks following pre-defined internal strategies
                </li>
                <li className='djm-dc-list-el'>
                Operate efficiently across tools and platforms within strict protocols                </li>
                <li className='djm-dc-list-el'>
                Track progress and performance with accuracy
                </li>
                <li className='djm-dc-list-el'>
                Collaborate with team leads for alignment and feedback
                </li>
                <li className='djm-dc-list-el'>
                Maintain high standards for security, precision, and timing
                </li>
            </ul> */}
            <div className="djm-dc-text">
            {job?.opt_req}
            </div>
            {/* <p className="djm-dc-subtitle2">
            Why Mind Stream?
            </p>
            <p className="djm-dc-text">
            We’re not chasing hype — we’re building strong, consistent operators. At Mind Stream, we value discipline over noise, and provide the environment and structure for long-term development in the crypto operations space.
            </p> */}
            <p className="djm-dc-subtitle1">
                Skills
            </p>
            <ul className='djm-dc-list-ul'>
                {
                    job?.skills?.map((skill)=>(
                        <li className='djm-dc-list-el'>
                        {skill}
                        </li>
                    ))
                }
                
            </ul>
            <p className="djm-dc-subtitle1">
                Other Benefits
            </p>
            <p className="djm-dc-text">
                {job?.add_benefits}
            {/* 💼 Flexible schedule — work when you’re most productive 🌍 100% remote — collaborate from anywhere in the world 🚀 Real career growth in the digital asset industry 📚 Training & mentorship — we welcome beginners and guide them */}
            </p>
            <div className="djm-dc-btncont">
                <button className='djm-dc-btn' onClick={()=>{
                    if(auth?.principal=="" || user?.user_type=="c"){
                        toast.error("Please register as a talent to apply for the job")
                        return
                    }
                    setOpenMessage(true)
                }}>
                    Message
                </button>
                <button className='djm-dc-btn' onClick={apply}>
                    Apply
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
        <ReactModal
          isOpen={openMessage}
          className='modal'
          ariaHideApp={false}
          style={{ 
              overlay: { backdropFilter: 'blur(3px)' , zIndex:50, backgroundColor:'rbg(0,0,0,0%)'}, 
          }}
        >
            <JobMessageModal openModal={setOpenMessage} setLoading={setLoading}/>
        </ReactModal>
    </div>
  )
}

export default DetailJob
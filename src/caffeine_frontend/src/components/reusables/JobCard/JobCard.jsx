import React, { useEffect, useState } from 'react'
import './jobCard.css'
import toast from 'react-hot-toast'
import { TfiWorld } from "react-icons/tfi";
import { CiLocationOn } from "react-icons/ci";
import { FaRegAddressCard } from "react-icons/fa";
import { CiWallet } from "react-icons/ci";
import { MdOutlineWorkOutline } from "react-icons/md";
import { useDispatch, useSelector } from 'react-redux';
import { updateJob } from '../../../redux/job/jobSlice';
import { FaPencil } from 'react-icons/fa6';
import ReactModal from 'react-modal';
import Loader from '../loader/Loader';

const JobCard = ({item,nav,source,openShortList,openProfile}) => {
    const [loading,setLoading]=useState(false)
    const actor=useSelector(state=>state.actor.value)
    const auth=useSelector(state=>state.auth.value)
    const user=useSelector(state=>state.user.value)
    const dispatch=useDispatch()

    async function approve(){
        toast.success("You approved to be hired to this job")
    
    }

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

            const res=await actor?.apply_to_job(item?.job_id,new_date)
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

    useEffect(()=>{
        console.log("job caomp : ",item)
    })
  return (
    <div className='jobcard' >
        <div className="jc-left">
            <div className="jcl-infocont">
                <img src={item?.comp_data?.img?.[0]} alt="company" className='jcl-ic-logo' />
                <div className="jcl-ic-info">
                    <p className="jcl-ic-title" onClick={()=>{
                        if(source=="display"){
                            nav('/jobs')
                            return
                        }
                        dispatch(updateJob(item))
                        nav('/jobDetail')
                    }}>
                        {item?.pos_title}
                    </p>
                    <div className="jcl-ic-row">
                        <p className="jcl-ic-company">
                            {item?.comp_data?.name}
                        </p>
                        {
                            item?.is_remote?
                            <>
                            <TfiWorld className='jcl-ic-icon'/>
                            <p className="jcl-ic-text">
                                Remote
                            </p>
                            </>
                            :
                            <></>
                        }
                        
                        <CiLocationOn className='jcl-ic-icon'/>
                        <p className="jcl-ic-text">
                            {item?.location}
                        </p>
                    </div>
                    <div className="jcl-ic-row">
                        <div className="jcl-ic-rowItem">
                            <FaRegAddressCard className='jcl-ic-icon'/>
                            <p className="jcl-ic-text">
                                {item?.work_hrs}
                            </p>
                        </div>
                        <div className="jcl-ic-rowItem">
                        
                        <MdOutlineWorkOutline className='jcl-ic-icon'/>
                        <p className="jcl-ic-text">
                            {item?.category}
                        </p>
                        </div>
                        <div className="jcl-ic-rowItem">

                        <CiWallet className='jcl-ic-icon'/>
                        <p className="jcl-ic-text">
                            {`${item?.salary} / yearly`}
                        </p>
                        </div>
                    </div>
                    <div className="jcl-tagcont">
                        {
                            item?.skills?.map((tag,index)=>(
                                <p className="jcl-tc-tag" key={index}>
                                    {tag}
                                </p>
                            ))
                        }
                    </div>
                </div>

            </div>

        </div>
        <div className="jc-right">
                <p className={item?.open?"jcr-status1":"jcr-status2"}>
                    {item?.open?"open":"closed"}
                </p>
                <div className="jcr-row">
                    <FaRegAddressCard className='jcr-icon'/>
                    <p className="jcr-text">
                        {`${item?.app_count} Applications`}
                    </p>
                </div>
                
                
                {
                    item?.open && source!="dash" && source!="display"?
                    <button className='jcr-apply-btn ' onClick={apply}>
                        Apply now
                    </button>
                    :
                    source=="dash"?
                    <>
                    <div className="jcr-row-edit" onClick={()=>{
                        dispatch(updateJob(item))
                        nav('/updateJob')
                    }}>
                        <FaPencil className='jcr-icon'/>
                        <p className="jcr-edit">
                            Edit Job
                        </p>
                    </div>
                    <button className='jcr-apply-btn' onClick={()=>{
                        dispatch(updateJob(item))
                        nav('/jobApplications')
                    }}>
                        View Applications
                    </button>
                    </>
                    :
                    <></>
                }
                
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

export default JobCard
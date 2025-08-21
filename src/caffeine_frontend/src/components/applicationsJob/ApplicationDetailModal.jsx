import React, { useState } from 'react'
import './applicationDetailModal.css'
import { RxCross1 } from 'react-icons/rx'
import toast from 'react-hot-toast'
import ReactModal from 'react-modal'
import Loader from '../reusables/loader/Loader'
import { useSelector } from 'react-redux'
import ApplicationMessageModal from './ApplicationMessageModal'

const ApplicationDetailModal = ({item,openModal,nav,fetchApp=()=>{}}) => {
    const [loading,setLoading]=useState(false)
    const actor=useSelector(state=>state.actor.value)
    const [openMessage,setOpenMessage]=useState(false)

    async function reject(){
        try {
            setLoading(true)
            const res=await actor?.reject_applicant(item?.app_data?.app_id)
            if(res!=null && res?.Ok!=undefined){

                toast.success("Candidate Rejected for this job")
                setLoading(false)
                openModal(false)
                fetchApp()
            }else{
                toast.error(res?.Ok)
                setLoading(false)
                openModal(false)
            }
        } catch (error) {
            setLoading(false)
            toast.error("Some error occured ")
            console.log(error)
        }
    }

    async function hire(){
        try {
            setLoading(true)
            const res=await actor?.hire_applicant(item?.app_data?.app_id)
            if(res!=null && res?.Ok!=undefined){

                toast.success("Candidate marked for this job")
                setLoading(false)
                openModal(false)
                nav('/companyJobs')
            }else{
                toast.error(res?.Ok)
                setLoading(false)
                openModal(false)
            }
        } catch (error) {
            setLoading(false)
            toast.error("Some error occured ")
            console.log(error)
        }
    }


  return (
    <div className='adm-main'>
            
        <p className="admm-title">
            {item?.app_data?.status=="Hired"?"Candidate Details":"Applicant details"  }  
        </p>
        
        <RxCross1 className='admm-cross' onClick={()=>openModal(false)}/>
        <div className="admm-hr">{`a`}</div>
        <div className="admm-datacont">
            <div className="admm-dc-imgcont">
                <img src={item?.img} alt="profile" className="admm-dc-ic-img" />
                <div >
                    <p className="admm-dc-ic-name">
                        {`${item?.fname} ${item?.lname}`}

                    </p>
                    <p className="admm-dc-ic-email">
                        {item?.job_category}
                    </p>
                </div>
            </div>
            <div className="admm-dc-row">
                <p className="admm-dc-title">
                    Summary
                </p>
                <p className="admm-dc-text">
                    {item?.bio}
                </p>
            </div>
            <div className="admm-dc-row">
                <p className="admm-dc-title">
                    Skills
                </p>
                <div className="admm-dc-tagcont">
                    {
                        item?.skills?.map((skill)=>(
                            <p className="admm-dc-tag">
                                {skill}
                            </p>
                        ))
                        
                    }
                </div>
            </div>
            <div className="admm-dc-row">
                <p className="admm-dc-title">
                    Portfolio links
                </p>
                <div className='admm-dc-pfcont' >
                    {
                        item?.portfolios[0]?.map((pf)=>(
                            <a href={pf} target='blank' className="admm-dc-pf">
                                {pf}
                            </a>
                        ))
                        
                    }
                </div>
            </div>
            <div className="admm-dc-row">
                <p className="admm-dc-title">
                    Contact Details
                </p>
                <div className="admm-dc-text">
                    <em>Phone : </em> {item?.phone}
                </div>
                <div className="admm-dc-text">
                    <em>Email : </em> {item?.email}
                </div>
            </div>
            
                
                <div className="admm-dc-btncont">
                    {/* <button className='admm-dc-btn' onClick={hire}>
                        Interested
                    </button> */}
                    {
                        item?.app_data?.status=="Pending"?
                        <button className='admm-dc-btn' onClick={reject}>
                            Reject
                        </button>
                        :
                        <></>
                    }
                    
                    <button className='admm-dc-btn' onClick={()=>{
                        setOpenMessage(true)
                    }}>
                        Contact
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
          <Loader
            />
        </ReactModal>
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
            <ApplicationMessageModal closeParent={openModal} item={item} openModal={setOpenMessage} setLoading={setLoading}/>
        </ReactModal>
    </div>
  )
}

export default ApplicationDetailModal
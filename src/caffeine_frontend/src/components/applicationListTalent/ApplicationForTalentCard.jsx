import React from 'react'
import './applicationForTalentCard.css'
import toast from 'react-hot-toast'
import { TfiWorld } from "react-icons/tfi";
import { CiLocationOn } from "react-icons/ci";
import { FaRegAddressCard } from "react-icons/fa";
import { CiWallet } from "react-icons/ci";
import { MdOutlineWorkOutline } from "react-icons/md";
import { useDispatch } from 'react-redux';
import { updateJob } from '../../../src/redux/job/jobSlice';

const ApplicationForTalentCard = ({item,nav}) => {
    const dispatch=useDispatch()
    async function approve(){
        toast.success("You approved to be hired to this job")
    }
  return (
    <div className='ApplicationForTalentCard' >
        <div className="aftc-left">
            <div className="aftcl-infocont">
                <img src={item?.comp_data?.img[0]} alt="company" className='aftcl-ic-logo' />
                <div className="aftcl-ic-info">
                    <p className="aftcl-ic-title" onClick={()=>{
                        dispatch(updateJob({...item?.job_data,comp_data:item?.comp_data}))
                        nav('/jobDetail')
                    }}>
                        {item?.job_data?.pos_title}
                    </p>
                    <div className="aftcl-ic-row">
                        <p className="aftcl-ic-company">
                            {item?.comp_data?.name}
                        </p>
                        <TfiWorld className='aftcl-ic-icon'/>
                        <p className="aftcl-ic-text">
                            Remote
                        </p>
                        <CiLocationOn className='aftcl-ic-icon'/>
                        <p className="aftcl-ic-text">
                            {item?.job_data?.location}
                        </p>
                    </div>
                    <div className="aftcl-ic-row">
                        <FaRegAddressCard className='aftcl-ic-icon'/>
                        <p className="aftcl-ic-text">
                            {item?.job_data?.work_hrs}
                        </p>
                        <MdOutlineWorkOutline className='aftcl-ic-icon'/>
                        <p className="aftcl-ic-text">
                            {item?.job_data?.category}
                        </p>
                        <CiWallet className='aftcl-ic-icon'/>
                        <p className="aftcl-ic-text">
                            {`${item?.job_data?.salary} / year`}
                        </p>
                    </div>
                    <div className="aftcl-tagcont">
                        {
                            item?.job_data?.skills?.map((tag,index)=>(
                                <p className="aftcl-tc-tag" key={index}>
                                    {tag}
                                </p>
                            ))
                        }
                    </div>
                </div>

            </div>

        </div>
        <div className="aftc-right">
                <p className={item?.status=="Hired"?"aftcr-status1":item?.status=="Pending"?"aftcr-status1 bg-yellow-500":"aftcr-status2"}>
                    {
                        item?.status
                    }

                </p>
                {/* <div className="aftcr-row">
                    <FaRegAddressCard className='aftcr-icon'/>
                    <p className="aftcr-text">
                        {`${item?.applications} Applications`}
                    </p>
                </div>
                <p className="aftcr-text">
                    {`Posted on : ${item?.posted}`}
                </p>
                {
                    item?.status=="open"?
                    <button className='aftcr-apply-btn'>
                        Apply now
                    </button>
                    :
                    <></>
                }
                 */}
        </div>
    </div>
  )
}

export default ApplicationForTalentCard
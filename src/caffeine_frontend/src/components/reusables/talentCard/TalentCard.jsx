import React, { useState } from 'react'
import { CiLocationOn } from 'react-icons/ci'
import './talentCard.css'
import { MdOutlineWorkOutline } from 'react-icons/md'
import { FaRegAddressCard } from 'react-icons/fa'
import ReactModal from 'react-modal'
import ApplicationDetailModal from '../../applicationsJob/ApplicationDetailModal'

const TalentCard = ({nav,item,source,fetchApp}) => {
    const [openDetail,setOpenDetail]=useState(false)
  return (
    <div className={source=="app"?'talentcard w-full':'talentcard'} >
        <div className="tln-c-left">
            <div className="tln-cl-infocont">
                <img src={item?.img?.[0]} alt="talent" className='tln-cl-ic-logo' />
                <div className="tln-cl-ic-info">
                    <p className="tln-cl-ic-title">
                        {`${item?.fname} ${item?.lname}`}
                    </p>

                    <div className="tln-cl-ic-row">    
                        <p className="tln-cl-ic-desc">
                            {"Blockchain developer"||item?.position_title}
                        </p> 
                        <div className="tln-cl-ic-rowItem">
                            <CiLocationOn className='tln-cl-ic-icon'/>
                            <p className="tln-cl-ic-text">
                                {item?.location?.[0]}
                            </p>
                        </div>               
                        
                    </div>
                    <div className="tln-cl-ic-row"> 
                    <div className="tln-cl-ic-rowItem">

                        <FaRegAddressCard className='tln-cl-ic-icon'/>
                        <p className="tln-cl-ic-text">
                            {item?.availability}
                        </p>
                        </div>
                        <div className="tln-cl-ic-rowItem">

                        <MdOutlineWorkOutline className='tln-cl-ic-icon'/>
                        <p className="tln-cl-ic-text">
                            {item?.job_category}
                        </p>
                        </div>
                    </div>
                    <div className="tln-cl-tagcont">
                        {
                            item?.skills?.[0]?.map((tag,index)=>(
                                <p className="tln-cl-tc-tag" key={index}>
                                    {tag}
                                </p>
                            ))
                        }
                    </div>
                </div>

            </div>

        </div>
        <div className="tln-c-right">
            {
                source=="app"?
                <button className="tln-cr-btn" onClick={()=>setOpenDetail(true)}>
                    View Details
                </button>
                :
                <p className={item?.status=="actively seeking"?"tln-cr-text1":"tln-cr-text2"}>
                    {item?.availability?.[0]}
                </p>
            }
                
        </div>
        <ReactModal
          isOpen={openDetail}
          className='modal'
          ariaHideApp={false}
          style={{ 
              overlay: { backdropFilter: 'blur(3px)' , zIndex:50, backgroundColor:'rbg(0,0,0,0%)'}, 
          }}
        >
          <ApplicationDetailModal
            nav={nav} 
            openModal={setOpenDetail} 
            item={item}
            fetchApp={fetchApp}
            />
        </ReactModal>
    </div>
  )
}

export default TalentCard
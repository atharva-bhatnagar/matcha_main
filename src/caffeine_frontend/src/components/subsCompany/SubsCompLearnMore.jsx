import React from 'react'
import './subsCompLearn.css'
import { RxCross1 } from "react-icons/rx";
import { FaCircleCheck, FaRegEnvelope } from "react-icons/fa6";
import { ImCross } from "react-icons/im";

const SubsCompLearnMore = ({free,pro,premium,openModal}) => {
  return (
    <div className='sclm-main'>
        <p className="sclm-title">
            Matcha Subscriptions
            
        </p>
        <RxCross1 className='sclm-cross' onClick={()=>openModal(false)}/>
        <div className="sclm-hr">{`a`}</div>
       
        <div className="sclm-dataCont">
            <p className="sclm-dc-title">
                Free Tier : 
            </p>
            <div className="sclm-dc-itemCont">
                {
                    free?.map((item)=>(
                        <div className="sclm-dc-ic-item">
                            {
                                item?.value?
                                <FaCircleCheck className='sclm-dc-ic-icon1'/>
                                :
                                <ImCross className='sclm-dc-ic-icon2'/>
                            }
                            <div className="sclm-dc-ic-text">
                                <em>{`${item?.title} : `}</em>
                                {item?.text}
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
        {/* <div className="sclm-dataCont">
            <p className="sclm-dc-title">
                Pro Tier : 
            </p>
            <div className="sclm-dc-itemCont">
                {
                    pro?.map((item)=>(
                        <div className="sclm-dc-ic-item">
                            {
                                item?.value?
                                <FaCircleCheck className='sclm-dc-ic-icon1'/>
                                :
                                <ImCross className='sclm-dc-ic-icon2'/>
                            }
                            <div className="sclm-dc-ic-text">
                                <em>{`${item?.title} : `}</em>
                                {item?.text}
                            </div>
                        </div>
                    ))
                }
            </div>
        </div> */}
    
        <div className="sclm-dataCont">
            <p className="sclm-dc-title">
                Pro Tier : 
            </p>
            <div className="sclm-dc-itemCont">
                {
                    premium?.map((item)=>(
                        <div className="sclm-dc-ic-item">
                            {
                                item?.value?
                                <FaCircleCheck className='sclm-dc-ic-icon1'/>
                                :
                                <ImCross className='sclm-dc-ic-icon2'/>
                            }
                            <div className="sclm-dc-ic-text">
                                <em>{`${item?.title} : `}</em>
                                {item?.text}
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
        
    </div>
  )
}

export default SubsCompLearnMore
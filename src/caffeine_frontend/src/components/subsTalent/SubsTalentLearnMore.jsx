import React from 'react'
import './subsTalentLearn.css'
import { RxCross1 } from "react-icons/rx";
import { FaCircleCheck, FaRegEnvelope } from "react-icons/fa6";
import { ImCross } from "react-icons/im";

const SubsTalentLearnMore = ({free,pro,openModal}) => {
  return (
    <div className='stlm-main'>
        <p className="stlm-title">
            Matcha Subscriptions
            
        </p>
        <RxCross1 className='stlm-cross' onClick={()=>openModal(false)}/>
        <div className="stlm-hr">{`a`}</div>
       
        <div className="stlm-dataCont">
            <p className="stlm-dc-title">
                Free Tier : 
            </p>
            <div className="stlm-dc-itemCont">
                {
                    free?.map((item)=>(
                        <div className="stlm-dc-ic-item">
                            {
                                item?.value?
                                <FaCircleCheck className='stlm-dc-ic-icon1'/>
                                :
                                <ImCross className='stlm-dc-ic-icon2'/>
                            }
                            <div className="stlm-dc-ic-text">
                                <em>{`${item?.title} : `}</em>
                                {item?.text}
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
        <div className="stlm-dataCont">
            <p className="stlm-dc-title">
                Pro Tier : 
            </p>
            <div className="stlm-dc-itemCont">
                {
                    pro?.map((item)=>(
                        <div className="stlm-dc-ic-item">
                            {
                                item?.value?
                                <FaCircleCheck className='stlm-dc-ic-icon1'/>
                                :
                                <ImCross className='stlm-dc-ic-icon2'/>
                            }
                            <div className="stlm-dc-ic-text">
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

export default SubsTalentLearnMore
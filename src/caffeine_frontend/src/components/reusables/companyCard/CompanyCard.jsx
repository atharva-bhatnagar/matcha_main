import React from 'react'
import './companyCard.css'
import { TfiWorld } from 'react-icons/tfi'
import { CiLocationOn, CiWallet } from 'react-icons/ci'
import { FaRegAddressCard } from 'react-icons/fa'
import { MdOutlineWorkOutline } from 'react-icons/md'
import { useDispatch } from 'react-redux'
import { updateCompany } from '../../../redux/company/companySlice'

const CompanyCard = ({item,nav}) => {
    const dispatch=useDispatch()
  return (
    <div className='companycard' >
       
        
        <div className="comp-c-left">
        {
            item?.subs?.[0]!="free"?
            // <p className={item?.subs?.[0]=="prem"?"comp-premtag":"comp-protag"}>
            <p className='comp-protag'>
                {/* {item?.subs?.[0]=="pro"?"pro":"pro"} */}
                pro
            </p>
            :
            <></>
        }
            <div className="comp-cl-infocont">
                <img src={item?.img?.[0]} alt="company" className='comp-cl-ic-logo' />
                <div className="comp-cl-ic-info">
                    <p className="comp-cl-ic-title" onClick={()=>{
                        dispatch(updateCompany(item))
                        nav('/companyDetail')

                    }}>
                        {item?.name}
                    </p>
                    <p className="comp-cl-ic-desc">
                            {item?.tagline?.[0]}
                    </p>
                    <div className="comp-cl-ic-row">                    
                        <CiLocationOn className='comp-cl-ic-icon'/>
                        <p className="comp-cl-ic-text">
                            {item?.location?.[0]}
                        </p>
                    </div>
                    <div className="comp-cl-tagcont">
                        {
                            item?.tags?.[0]?.map((tag,index)=>(
                                <p className="comp-cl-tc-tag" key={index}>
                                    {tag}
                                </p>
                            ))
                        }
                    </div>
                </div>

            </div>

        </div>
        <div className="comp-c-right">
                <p className="comp-cr-text">
                    {`Jobs posted : ${item?.job_count}`}
                </p>
                <p className="comp-cr-text">
                    {`Open jobs : ${item?.job_count}`}
                </p>
                <button className='comp-cr-btn' onClick={()=>window.open(item?.website,'blank')}>
                    Visit
                </button>
        </div>
    </div>
  )
}

export default CompanyCard
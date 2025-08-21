import React from 'react'
import { RxCross1 } from 'react-icons/rx'
import './paymentOptions.css'


const PaymentOptions = ({openModal,setOption,option,openNext,options}) => {
  return (
    <div className='tpo-main'>
        <p className="tpom-title">
            Payment Methods
            
        </p>
        <RxCross1 className='tpom-cross' onClick={()=>openModal(false)}/>
        <div className="tpom-optcont">
            {
                options.map((opt)=>(
                    <div className={opt.value==option?"tpom-option border-blue-royal":"tpom-option"}>
                        <input 
                            className='tpom-radio'
                            type="radio" 
                            value={opt.value} 
                            checked={opt.value==option} 
                            onChange={(e)=>setOption(e.target.value)}
                        />
                        {
                            opt?.icon
                        }
                        <p className="tpom-opttext">
                            {opt.text}
                        </p>
                    </div>
                ))
            }
        </div>
        <div className="tpom-btncont">
            <button className='tpom-btn' onClick={()=>{
                openModal(false)
                openNext(true)
            }}>
                Continue
            </button>
        </div>
    </div>
  )
}

export default PaymentOptions
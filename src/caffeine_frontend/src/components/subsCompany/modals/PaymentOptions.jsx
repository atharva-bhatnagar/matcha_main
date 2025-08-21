import React from 'react'
import { RxCross1 } from 'react-icons/rx'
import './paymentOptions.css'


const PaymentOptions = ({openModal,setOption,option,openNext,options}) => {
  return (
    <div className='cpo-main'>
        <p className="cpom-title">
            Payment Methods
            
        </p>
        <RxCross1 className='cpom-cross' onClick={()=>openModal(false)}/>
        <div className="cpom-optcont">
            {
                options.map((opt)=>(
                    <div className={opt.value==option?"cpom-option border-blue-royal":"cpom-option"}>
                        <input 
                            className='cpom-radio'
                            type="radio" 
                            value={opt.value} 
                            checked={opt.value==option} 
                            onChange={(e)=>setOption(e.target.value)}
                        />
                        {
                            opt?.icon
                        }
                        <p className="cpom-opttext">
                            {opt.text}
                        </p>
                    </div>
                ))
            }
        </div>
        <div className="cpom-btncont">
            <button className='cpom-btn' onClick={()=>{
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
import React, { useState } from 'react'
import './connect.css'
import { RxCross1 } from "react-icons/rx";
import toast from 'react-hot-toast';

const ConnectModal = ({openModal,loginC,loginT,userType}) => {
    if(userType==0){
        return (
            <div className='connect-modal' >
                <RxCross1 className='connect-modal-cross' onClick={()=>openModal(false)}/>
                <p className="connect-modal-title">
                    You are here to ... 
                </p>
                <div className="connect-options">
                    <div className="connect-option" onClick={()=>setUserType(1)}>
                        <img src="avatar1.png" alt="nfid" className="connect-option-img" />
                        <p className="connect-option-text">Hire someone</p>
                    </div>
                    <div className="connect-option" onClick={()=>setUserType(2)}>
                        <img src="work1.png" alt="nfid" className="connect-option-img" />
                        <p className="connect-option-text">Get hired</p>
                    </div>

                </div>
            </div>
          )
    }else{
        return (
            <div className='connect-modal' >
                <RxCross1 className='connect-modal-cross' onClick={()=>openModal(false)}/>
                <p className="connect-modal-title">
                    Connect Wallet
                </p>
                <div className="connect-options">
                    <div className="connect-option" onClick={userType==1?loginC:loginT}>
                        <img src="iid.png" alt="iid" className="connect-option-img" />
                        <p className="connect-option-text">Internet Identity</p>
                    </div>
                    {/* <div className="connect-option">
                        <img src="plug.png" alt="plug" className="connect-option-img" />
                        <p className="connect-option-text">Plug</p>
                    </div> */}
                    <div className="connect-option" onClick={()=>{
                        toast.error("Cannot use nfid in local")
                    }}>
                        <img src="gid.png" alt="nfid" className="connect-option-img" onClick={()=>toast.error("Temporarily unavailable, try Internet Identity")} />
                        <p className="connect-option-text">Google</p>
                    </div>
                </div>
            </div>
          )
    }
}

export default ConnectModal
import React from 'react'
import './disclaimer.css'
import { useDispatch } from 'react-redux'
import { updateDis } from '../../../redux/disclaimer/disSlice'

const data={
    p1:"Matcha will never ask you for money, financial information, or personal details for any purpose. We strongly advise you to be cautious of any individual or entity that requests money or financial assistance through our platform. Such requests may be fraudulent, and we recommend refraining from sharing any sensitive information or making any monetary transactions.",
    p2:"Our official representatives will not contact you directly to request money or financial assistance. If you receive any communication claiming to be from Matcha team, asking for money or personal information, please disregard it and report the incident to us immediately.",
    p3:"We may have verification processes in place to ensure the authenticity and security of our users and their activities. However, we will never charge any fees or payments for these verification processes. If you encounter any request for payment related to verification, please report it to us promptly.",
    p4:"It is crucial to remain vigilant and exercise caution while interacting with others on Matcha. Be wary of any suspicious or unsolicited offers, requests, or communications that seem too good to be true. Use your discretion and report any suspicious activity to our support team.",
    p5:"If you come across any individuals or activities on Matcha that you believe to be involved in illicit or fraudulent practices, we strongly encourage you to report them to us immediately. Your assistance in identifying and reporting such incidents helps us maintain a safe environment for all users.",
    t1:"1. Financial Requests:",
    t2:"2. Unauthorized Representatives:",
    t3:"3. Verification Processes:",
    t4:"4. Vigilance and Awareness:",
    t5:"5. Reporting Illicit Practices:"
}

const Disclaimer = ({openModal}) => {
    const dispatch=useDispatch()
  return (
    <div className='disclaimer-main'>
        <p className="dism-title">
            User Disclaimer
        </p>
        <div className="dism-hr">a</div>
        <p className="dism-text">
        Protecting Matcha users and maintaining their trust is of utmost importance to us. We aim to make our users aware of potential illicit practices that may be conducted by third-party users on our website. Please read the following disclaimer carefully to understand the precautions you should take while using our platform:
        </p>

        <div className="dism-item">
            <p className="dism-item-title">
                {data.t1}
            </p>
            <p className="dism-item-para">
                {data.p1}
            </p>
        </div>
        <div className="dism-item">
            <p className="dism-item-title">
                {data.t2}
            </p>
            <p className="dism-item-para">
                {data.p2}
            </p>
        </div>
        <div className="dism-item">
            <p className="dism-item-title">
                {data.t3}
            </p>
            <p className="dism-item-para">
                {data.p3}
            </p>
        </div>
        <div className="dism-item">
            <p className="dism-item-title">
                {data.t4}
            </p>
            <p className="dism-item-para">
                {data.p4}
            </p>
        </div>
        <div className="dism-item">
            <p className="dism-item-title">
                {data.t5}
            </p>
            <p className="dism-item-para">
                {data.p5}
            </p>
        </div>
        <p className="dism-text">
        By closing/accepting to this disclaimer, you acknowledge that you have read and understood the following information. Matcha cannot be held liable for any illicit or fraudulent activities perpetrated by individuals. This disclaimer serves as a general source of information and guidance and is not comprehensive. We advise you to acquaint yourself with our terms of service, privacy policy, and other pertinent documents to gain a better understanding of your rights and obligations when using Matcha.
        </p>
        <div className="dism-hr">a</div>
        <div className="dism-inputcont">
            <div className="dism-input">
                <input type="checkbox" className='dism-check' />
                <p className="dism-i-text">
                    I understand and agree with the required precautions
                </p>
            </div>
            <button className="dism-btn" onClick={()=>{
                dispatch(updateDis(true))
                openModal(false)

            }}>
                Accept
            </button>
        </div>
    </div>
  )
}

export default Disclaimer
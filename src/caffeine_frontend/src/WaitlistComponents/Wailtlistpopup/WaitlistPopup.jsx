import React from 'react'
import './waitlistPopup.css'
import { RxCross2 } from "react-icons/rx";

const WaitlistPopup = ({openModal}) => {
  return (
    <div className='wlp' onClick={()=>{openModal(false)}}>
      <RxCross2 className='wlp-cross'/>
      <p className="wlp-title">
        Welcome to the waitlist!
      </p>
      <p className="wlp-text">
        Check your inbox for your confirmation email. Don't forget tocheck spam if it's not there.
      </p>
      <p className="wlp-text">
        To make sure you don't miss updates, please add <em>hello@matchatalent.io</em> to your contacts
      </p>
    </div>
  )
}

export default WaitlistPopup
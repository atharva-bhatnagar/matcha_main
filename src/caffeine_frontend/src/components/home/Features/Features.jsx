import React from 'react'
import './features.css'

const Features = () => {
  return (
    <div className='h-feature-sec'>

      <h1 className="h-feat-title">
        Our Features
      </h1>
      <div className="h-feat-card-cont">
        <div className="h-feat-card-subcont">
          <img src='support.png' alt="support" className="feat-card1"/>
          <img src='crypto.png' alt='crypto' className="feat-card2"/>
        </div>
        <img src='beyond.png' alt='beyond' className="feat-bigcard"/>
      </div>
    </div>
  )
}

export default Features
import React from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/reusables/navbar/Navbar'
import Footer from '../components/reusables/footer/Footer'
import SignUpTalent from '../components/SignUpTalent/SignUpTalent'

const TalentReg = () => {
    const nav=useNavigate()
  return (
    <div className='page'>
        <Navbar nav={nav}/>
        <SignUpTalent nav={nav}/>
        <Footer nav={nav}/>
    </div>
  )
}

export default TalentReg
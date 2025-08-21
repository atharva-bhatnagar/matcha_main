import React from 'react'
import Navbar from '../components/reusables/navbar/Navbar'
import Footer from '../components/reusables/footer/Footer'
import MessageTalent from '../components/messageTalent/MessageTalent'
import { useNavigate } from 'react-router-dom'

const TalentMessages = () => {
    const nav=useNavigate()
  return (
    <div className='page'>
        <Navbar nav={nav}/>
        <MessageTalent nav={nav}/>
        <Footer nav={nav}/>
    </div>
  )
}

export default TalentMessages
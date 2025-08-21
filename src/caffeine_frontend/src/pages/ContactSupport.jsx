import React from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/reusables/navbar/Navbar'
import Footer from '../components/reusables/footer/Footer'
import Support from '../components/contactSupport/Support'

const ContactSupport = () => {
    const nav=useNavigate()
  return (
    <div className='page'>
        <Navbar nav={nav}/>
        <Support nav={nav}/>
        <Footer nav={nav}/>
    </div>
  )
}

export default ContactSupport
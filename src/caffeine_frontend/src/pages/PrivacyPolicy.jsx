import React from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/reusables/navbar/Navbar'
import Footer from '../components/reusables/footer/Footer'
import Privacy from '../components/privacy/Privacy'

const PrivacyPolicy = () => {
  const nav=useNavigate()
  return (
    <div className='page'>
      <Navbar nav={nav}/>
      <Privacy nav={nav}/>
      <Footer nav={nav}/>
    </div>
  )
}

export default PrivacyPolicy
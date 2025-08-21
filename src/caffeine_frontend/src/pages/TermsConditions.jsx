import React from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/reusables/navbar/Navbar'
import Footer from '../components/reusables/footer/Footer'
import Terms from '../components/terms/Terms'

const TermsConditions = () => {
  const nav=useNavigate()
  return (
    <div className='page'>
      <Navbar nav={nav}/>
      <Terms nav={nav}/>
      <Footer nav={nav}/>
    </div>
  )
}

export default TermsConditions
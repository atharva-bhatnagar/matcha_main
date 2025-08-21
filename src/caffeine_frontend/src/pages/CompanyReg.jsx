import React from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/reusables/navbar/Navbar'
import Footer from '../components/reusables/footer/Footer'
import SignUpComp from '../components/SignUpComp/SignUpComp'

const CompanyReg = () => {
    const nav=useNavigate()
  return (
    <div className='page'>
        <Navbar nav={nav}/>
        <SignUpComp nav={nav}/>
        <Footer nav={nav}/>
    </div>
  )
}

export default CompanyReg
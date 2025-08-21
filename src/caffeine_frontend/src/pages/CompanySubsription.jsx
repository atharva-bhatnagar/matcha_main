import React from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/reusables/navbar/Navbar'
import Footer from '../components/reusables/footer/Footer'
import SubsCompany from '../components/subsCompany/SubsCompany'

const CompanySubsription = () => {
    const nav=useNavigate()
  return (
    <div className='page'>
        <Navbar nav={nav}/>
        <SubsCompany nav={nav}/>
        <Footer nav={nav}/>
    </div>
  )
}

export default CompanySubsription
import React from 'react'
import Navbar from '../components/reusables/navbar/Navbar'
import { useNavigate } from 'react-router-dom'
import DetailCompany from '../components/DetailCompany/DetailCompany'
import Footer from '../components/reusables/footer/Footer'

const CompanyDetail = () => {
    const nav=useNavigate()
  return (
    <div className='companies-d-page'>
        <Navbar nav={nav}/>
        <DetailCompany nav={nav}/>
        <Footer nav={nav}/>
    </div>
  )
}

export default CompanyDetail
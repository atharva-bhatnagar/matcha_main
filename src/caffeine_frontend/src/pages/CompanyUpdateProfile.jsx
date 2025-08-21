import React from 'react'
import Navbar from '../components/reusables/navbar/Navbar'
import { useNavigate } from 'react-router-dom'
import Footer from '../components/reusables/footer/Footer'
import UpdateProfileCompany from '../components/updateProfileCompany/UpdateProfileCompany'

const CompanyUpdateProfile = () => {
    const nav=useNavigate()
    return (
      <div className='page'>
        <Navbar nav={nav}/>
        <UpdateProfileCompany nav={nav}/>
        <Footer nav={nav}/>
      </div>
    )
}

export default CompanyUpdateProfile
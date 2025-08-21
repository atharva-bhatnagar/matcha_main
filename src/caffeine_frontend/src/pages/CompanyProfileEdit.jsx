import React from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/reusables/navbar/Navbar'
import Footer from '../components/reusables/footer/Footer'
import EditProfileComp from '../components/EditProfileComp/EditProfileComp'

const CompanyProfileEdit = () => {
    const nav=useNavigate()
  return (
    <div className='page'>
        <Navbar nav={nav}/>
        <EditProfileComp nav={nav}/>
        <Footer nav={nav}/>
    </div>
  )
}

export default CompanyProfileEdit
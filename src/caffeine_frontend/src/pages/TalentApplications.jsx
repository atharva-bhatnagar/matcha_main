import React from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/reusables/navbar/Navbar'
import ApplicationListTalent from '../components/applicationListTalent/ApplicationListTalent'
import Footer from '../components/reusables/footer/Footer'

const TalentApplications = () => {
    const nav=useNavigate()
  return (
    <div className='page'>
        <Navbar nav={nav}/>
        <ApplicationListTalent nav={nav}/>
        <Footer nav={nav}/>
    </div>
  )
}

export default TalentApplications
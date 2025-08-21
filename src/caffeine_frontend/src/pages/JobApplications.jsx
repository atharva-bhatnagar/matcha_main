import React from 'react'
import {useNavigate} from 'react-router-dom'
import Navbar from '../components/reusables/navbar/Navbar'
import Footer from '../components/reusables/footer/Footer'
import ApplicationsJob from '../components/applicationsJob/ApplicationsJob'

const JobApplications = () => {
    const nav=useNavigate()
  return (
    <div className='page'>
        <Navbar nav={nav}/>
        <ApplicationsJob nav={nav}/>
        <Footer nav={nav}/>
    </div>
  )
}

export default JobApplications
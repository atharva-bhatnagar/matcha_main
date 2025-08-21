import React from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/reusables/navbar/Navbar'
import Footer from '../components/reusables/footer/Footer'
import JobsCompany from '../components/jobsCompany/JobsCompany'

const CompanyJobs = () => {
    const nav=useNavigate()
  return (
    <div className='page'>
        <Navbar nav={nav}/>
        <JobsCompany nav={nav}/>
        <Footer nav={nav}/>
    </div>
  )
}

export default CompanyJobs
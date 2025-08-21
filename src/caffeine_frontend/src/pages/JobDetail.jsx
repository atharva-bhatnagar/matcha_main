import React from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/reusables/navbar/Navbar'
import Footer from '../components/reusables/footer/Footer'
import DetailJob from '../components/DetailJob/DetailJob'

const JobDetail = () => {
    const nav=useNavigate()
  return (
    <div className='jobs-d-page'>
        <Navbar nav={nav}/>
        <DetailJob nav={nav}/>
        <Footer nav={nav}/>
    </div>
  )
}

export default JobDetail
import React from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/reusables/navbar/Navbar'
import Footer from '../components/reusables/footer/Footer'
import UpdateJob from '../components/updateJob/UpdateJob'

const JobUpdate = () => {
    const nav=useNavigate()
  return (
    <div className='page'>
        <Navbar nav={nav}/>
        <UpdateJob nav={nav}/>
        <Footer nav={nav}/>
    </div>
  )
}

export default JobUpdate
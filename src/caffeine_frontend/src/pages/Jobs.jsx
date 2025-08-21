import React from 'react'
import Navbar from '../components/reusables/navbar/Navbar'
import { useNavigate } from 'react-router-dom'
import Footer from '../components/reusables/footer/Footer'
import JobsMain from '../components/Jobs/JobsMain'

const Jobs = () => {
    const nav=useNavigate()
  return (
    <div className='jobs-page'>
        <Navbar nav={nav}/>
        <JobsMain nav={nav}/>
        <Footer nav={nav}/>
        <img 
          src="bg_circle.png" 
          alt="macha circle" 
          className="jobs-grad1" 
        />
        <img 
          src="bg_circle.png" 
          alt="macha circle" 
          className="jobs-grad2" 
        />
    </div>
  )
}

export default Jobs
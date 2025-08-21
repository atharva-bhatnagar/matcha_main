import React from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/reusables/navbar/Navbar'
import Footer from '../components/reusables/footer/Footer'
import CompaniesMain from '../components/companies/CompaniesMain'

const Companies = () => {
    const nav=useNavigate()
  return (
    <div className='companies-page'>
        <Navbar nav={nav}/>
        <CompaniesMain nav={nav}/>
        <Footer nav={nav}/>
        <img 
          src="bg_circle.png" 
          alt="macha circle" 
          className="comps-grad1" 
        />
        <img 
          src="bg_circle.png" 
          alt="macha circle" 
          className="comps-grad2" 
        />
    </div>
  )
}

export default Companies
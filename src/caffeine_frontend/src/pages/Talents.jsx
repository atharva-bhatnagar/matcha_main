import React from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/reusables/navbar/Navbar'
import Footer from '../components/reusables/footer/Footer'
import TalentsMain from '../components/talents/TalentsMain'

const Talents = () => {
  const nav=useNavigate()
  return (
    <div className='talents-page'>
      <Navbar nav={nav}/>
      <TalentsMain/>
      <Footer nav={nav}/>
      <img 
          src="bg_circle.png" 
          alt="macha circle" 
          className="tln-grad1" 
        />
        <img 
          src="bg_circle.png" 
          alt="macha circle" 
          className="tln-grad2" 
        />
    </div>
  )
}

export default Talents
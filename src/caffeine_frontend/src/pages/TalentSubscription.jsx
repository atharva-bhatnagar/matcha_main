import React from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/reusables/navbar/Navbar'
import Footer from '../components/reusables/footer/Footer'
import SubsTalent from '../components/subsTalent/SubsTalent'

const TalentSubscription = () => {
    const nav=useNavigate()
  return (
    <div className='page'>
        <Navbar nav={nav}/>
        <SubsTalent nav={nav}/>
        <Footer nav={nav}/>
    </div>
  )
}

export default TalentSubscription
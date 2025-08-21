import React from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/reusables/navbar/Navbar'
import Footer from '../components/reusables/footer/Footer'
import EditProfileTalent from '../components/EditProfileTalent/EditProfileTalent'

const TalentProfileEdit = () => {
    const nav=useNavigate()
  return (
    <div className='page'>
        <Navbar nav={nav}/>
        <EditProfileTalent nav={nav}/>
        <Footer nav={nav}/>
    </div>
  )
}

export default TalentProfileEdit
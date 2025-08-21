import React from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/reusables/navbar/Navbar'
import Footer from '../components/reusables/footer/Footer'
import UpdateProfileTalent from '../components/updateProfileTalent/UpdateProfileTalent'

const TalentUpdateProfile = () => {
  const nav=useNavigate()
  return (
    <div className='page'>
      <Navbar nav={nav}/>
      <UpdateProfileTalent nav={nav}/>
      <Footer nav={nav}/>
    </div>
  )
}

export default TalentUpdateProfile
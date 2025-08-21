import React from 'react'
import Footer from '../components/reusables/footer/Footer'
import ExploreMain from '../components/explore/ExploreMain'
import Navbar from '../components/reusables/navbar/Navbar'
import { useNavigate } from 'react-router-dom'

const Explore = () => {
  const nav=useNavigate()
  return (
    <div className='page'>
      <Navbar nav={nav}/>
      <ExploreMain nav={nav}/>
      <Footer nav={nav}/>
    </div>
  )
}

export default Explore
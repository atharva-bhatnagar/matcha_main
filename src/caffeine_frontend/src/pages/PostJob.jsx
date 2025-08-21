import React from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/reusables/navbar/Navbar'
import Footer from '../components/reusables/footer/Footer'
import PostJobMain from '../components/postJobMain/PostJobMain'

const PostJob = () => {
    const nav=useNavigate()
  return (
    <div className='page'>
        <Navbar nav={nav}/>
        <PostJobMain nav={nav}/>
        <Footer nav={nav}/>
    </div>
  )
}

export default PostJob
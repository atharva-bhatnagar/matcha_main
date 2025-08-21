import React, { useEffect, useState } from 'react'
import WaitlistMain from '../components/waitlist/WaitlistMain'
import Hero from '../WaitlistComponents/Hero/Hero'
import Features from '../WaitlistComponents/Features/Features'
import BuiltFor from '../WaitlistComponents/BuiltFor/BuiltFor'
import FounderDialog from '../WaitlistComponents/FounderDialog/FounderDialog'
import WaitlistForm from '../WaitlistComponents/WaitlistForm/WaitlistForm'
import Footer from '../WaitlistComponents/Footer/Footer'
import Benefits from '../WaitlistComponents/Benefits/Benefits'
import ReactModal from 'react-modal'
import FormModal from '../WaitlistComponents/FormModal/FormModal'
import Loader from '../components/reusables/loader/Loader'
import FormModal2 from '../WaitlistComponents/FormModal/FormModal2'
import WaitlistPopup from '../WaitlistComponents/Wailtlistpopup/WaitlistPopup'

const userTypes=[
  "Company",
  "Talent"
]
const subTypes=[
  "Free",
  "Pro"
]

const Waitlist = () => {
  const [openForm,setOpenForm]=useState(false)
  const [data,setData]=useState({
    name:"",
    website:"",
    email:"",
    company:"",
    linkedIn:"",
    userType:userTypes[0],
    subTypes:subTypes[1]
})
const [loading,setLoading]=useState(false)
const [submitted,setSubmitted]=useState(false)

useEffect(() => {
  if (openForm) {
    document.body.style.overflowY = 'hidden';
  } else {
    document.body.style.overflowY = 'auto';
  }

  return () => {
    document.body.style.overflowY = 'auto'; // Reset on unmount
  };
}, [openForm]);


  return (
    // <WaitlistMain/>
    <div className="page">
      <Hero
        openModal={setOpenForm}
      />
      <Features 
        openModal={setOpenForm}
        userTypes={userTypes}
        subTypes={subTypes}
        setData={setData}
        data={data}
      />
      <BuiltFor />
      <Benefits 
        openModal={setOpenForm}
        userTypes={userTypes}
        setData={setData}
        data={data}
        />
      <FounderDialog />
      {/* <WaitlistForm/> */}
      <Footer/>
      {/* <div className="wh-bg-cont">
            <img src="bg_circle.png" alt="bg" className='wh-bg-circle' />
        </div> */}
        <ReactModal
          isOpen={openForm}
          className='modal'
          ariaHideApp={false}
          style={{ 
              overlay: { backdropFilter: 'blur(3px)' , zIndex:50, backgroundColor:'rbg(0,0,0,0%)',paddingTop:'450px', paddingBottom:'250px',overflowY:'auto',scrollbarWidth:'none',top:'0'}, 

          }}
        >
          <FormModal2 
            openModal={setOpenForm}
            data={data}
            setData={setData}
            subTypes={subTypes}
            userTypes={userTypes}
            setLoading={setLoading}
            setSubmitted={setSubmitted}
          />
        </ReactModal>
        <ReactModal
          isOpen={loading}
          className='modal'
          ariaHideApp={false}
          style={{ 
              overlay: { backdropFilter: 'blur(3px)' , zIndex:50, backgroundColor:'rbg(0,0,0,0%)',overflowY:'auto',scrollbarWidth:'none'}, 
          }}
        >
          <Loader
          />
        </ReactModal>
        <ReactModal
          isOpen={submitted}
          className='modal'
          ariaHideApp={false}
          style={{ 
              overlay: { backdropFilter: 'blur(3px)' , zIndex:50, backgroundColor:'rbg(0,0,0,0%)',overflowY:'auto',scrollbarWidth:'none'}, 
          }}
        >
          <WaitlistPopup openModal={setSubmitted}/>
        </ReactModal>
    </div>
  )
}

export default Waitlist
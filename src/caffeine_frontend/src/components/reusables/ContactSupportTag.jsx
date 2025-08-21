import React from 'react'

const ContactSupportTag = ({nav}) => {
  return (
    <div 
        className='font-inter border-b-0 z-30 fixed bottom-0 py-2 px-8 text-white-normal bg-blue-royal border-[1px] border-white-normal rounded-t-xl text-lg font-semibold right-10 cursor-pointer'
        onClick={()=>nav('/support')}
    >
        Contact Support
    </div>
  )
}

export default ContactSupportTag
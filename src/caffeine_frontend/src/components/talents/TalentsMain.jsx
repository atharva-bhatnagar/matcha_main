import React, { useEffect, useState } from 'react'
import './talents.css'
import { IoIosSearch } from 'react-icons/io'
import CompanyCard from '../reusables/companyCard/CompanyCard'
import TalentCard from '../reusables/talentCard/TalentCard'
import { useSelector } from 'react-redux'
import ReactModal from 'react-modal'
import Loader from '../reusables/loader/Loader'

const arr=[
    {
        name:"Atharav bhatnagar",
        location:"India",
        availability:"Full-time",
        img:"avatar2.png",
        profession:"Blockchain Developer",
        status:"not looking"
    },
    {
        name:"Abdullahi Abdullateef",
        location:"Nigeria",
        availability:"Full-time",
        img:"avatar1.png",
        profession:"Community Manager",
        status:"looking actively"
    },
    {
        name:"Atharav bhatnagar",
        location:"India",
        availability:"Full-time",
        img:"avatar3.png",
        profession:"Blockchain Developer",
        status:"not looking"
    },
    {
        name:"Abdullahi Abdullateef",
        location:"Nigeria",
        availability:"Full-time",
        img:"avatar1.png",
        profession:"Community Manager",
        status:"looking actively"
    },
    {
        name:"Atharav bhatnagar",
        location:"India",
        availability:"Full-time",
        img:"avatar3.png",
        profession:"Blockchain Developer",
        status:"not looking"
    },
    {
        name:"Abdullahi Abdullateef",
        location:"Nigeria",
        availability:"Full-time",
        img:"avatar1.png",
        profession:"Community Manager",
        status:"looking actively"
    },
]


const TalentsMain = ({nav}) => {

    const actor=useSelector(state=>state.actor.value)
    const [talents,setTalents]=useState([])
    const [loading,setLoading]=useState(false)

    async function searchTalents(str){
        try {
            setLoading(true)
            const res=await actor?.search_talents(str,0)
            console.log(res)
            if(res!=null){
                setTalents([...res])
            }
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log(error)
        }
    }

    const handleKeydown=(e)=>{
        const code=e.keyCode || e.which
        if(
            (code!==13 && code!==188) 
        ){
            return
        }
        searchTalents(e.target.value)
    }

    useEffect(()=>{
        searchTalents("")
    },[])

  return (
    <div className='talents-main'>
        <div className="tlsm-search-sec">
        <div className="tlsm-ss-search-cont">
                <IoIosSearch className='tlsm-ss-search-icon'/>
                <input 
                    type="text" 
                    className="tlsm-ss-search-inp" 
                    placeholder='Search for Profile name'
                    onKeyDown={handleKeydown}
                />
            </div>
        </div>
        <div className="tlsm-listing-sec">
            <p className="tlsm-ls-title">
                Talent Listing
            </p>
            {/* <p className="tlsm-ls-text1">
            Talents who have agreed to make their profiles public will exclusively have their profiles displayed here. Our upcoming features will benefit talents who have marked their profiles as public. If as a talent, you haven’t yet opted to mark your profile as public, please consider marking your profile as public. Our new features will enhance the visibility of public profiles only, thus making it easier for talents to find their dream job while enabling companies to find talents that best match their job requirements.
            </p> */}
            <p className="tlsm-ls-text2">
            {`Showing ${talents?.length>0?1:0}-${talents?.length}  of ${talents?.length} Public Profiles`}
            </p>
            <div className="tlsm-ls-line">a</div>
            {
                talents?.length>0?
                    <div className="tlsm-ls-list">
                        {
                            talents.map((item)=>(
                                <TalentCard item={item} />
                            ))
                        }
                    </div>
                :
                    <p className="tlsm-ls-empty">
                        No Listings to show, Try changing the search query
                    </p>
            }
            
        </div>
        <ReactModal
          isOpen={loading}
          className='modal'
          ariaHideApp={false}
          style={{ 
              overlay: { backdropFilter: 'blur(3px)' , zIndex:50, backgroundColor:'rbg(0,0,0,0%)'}, 
          }}
        >
          <Loader/>
        </ReactModal>
    </div>
  )
}

export default TalentsMain
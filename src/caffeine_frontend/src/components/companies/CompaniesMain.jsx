import React, { useEffect, useState } from 'react'
import './companies.css'
import JobCard from '../reusables/JobCard/JobCard'
import { IoIosSearch } from 'react-icons/io'
import CompanyCard from '../reusables/companyCard/CompanyCard'
import { useSelector } from 'react-redux'

const comp_arr=[
    {
        name:"Quantum Leap Labs",
        desc:"We Empower Visionaries to Thrive on the ICP Ecosystem",
        location:"Canada",
        jobs:56,
        open:33,
        tags:[
            "Web3",
            "Icubator",
            "ICP Accelerator"
        ],
        img:"qll2.jpeg"
    },
    {
        name:"BIP Quantum",
        desc:"Create your intellectual property using our AI-powered tools",
        location:"United States",
        jobs:37,
        open:13,
        tags:[
            "Team Management",
            "Finance",
            "Artificial Intelligence"
        ],
        img:"bip.jpg"
    },
    {
        name:"Quantum Leap Labs",
        desc:"We Empower Visionaries to Thrive on the ICP Ecosystem",
        location:"Canada",
        jobs:56,
        open:33,
        tags:[
            "Web3",
            "Icubator",
            "ICP Accelerator"
        ],
        img:"qll2.jpeg"
    },
    {
        name:"BIP Quantum",
        desc:"Create your intellectual property using our AI-powered tools",
        location:"United States",
        jobs:37,
        open:13,
        tags:[
            "Team Management",
            "Finance",
            "Artificial Intelligence"
        ],
        img:"bip.jpg"
    },
    {
        name:"Quantum Leap Labs",
        desc:"We Empower Visionaries to Thrive on the ICP Ecosystem",
        location:"Canada",
        jobs:56,
        open:33,
        tags:[
            "Web3",
            "Icubator",
            "ICP Accelerator"
        ],
        img:"qll2.jpeg"
    },
    {
        name:"BIP Quantum",
        desc:"Create your intellectual property using our AI-powered tools",
        location:"United States",
        jobs:37,
        open:13,
        tags:[
            "Team Management",
            "Finance",
            "Artificial Intelligence"
        ],
        img:"bip.jpg"
    },

]




const CompaniesMain = ({nav}) => {

    const [companies,setCompanies]=useState([])
    const actor=useSelector(state=>state.actor.value)
    const [loading,setLoading]=useState(false)

    async function searchCompanies(str){
        try {
            setLoading(true)
            const res=await actor?.search_companies(str,0)
            console.log(res)
            if(res!=null){
                setCompanies([...res])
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
        searchCompanies(e.target.value)
    }

    useEffect(()=>{
        searchCompanies("")
    },[])
  return (
    <div className='companies-main'>
        <div className="cpsm-search-sec">
        <div className="cpsm-ss-search-cont">
                <IoIosSearch className='cpsm-ss-search-icon'/>
                <input 
                    type="text" 
                    className="cpsm-ss-search-inp" 
                    placeholder='Search for Company name'
                    onKeyDown={handleKeydown}
                />
            </div>
        </div>
        <div className="cpsm-listing-sec">
            <p className="cpsm-ls-title">
                Company Listing
            </p>
            <p className="cpsm-ls-text">
            {`Showing ${companies?.length>0?1:0}-${companies?.length}  of ${companies?.length} Active Companies`}
            </p>
            <div className="cpsm-ls-line">a</div>
            {
                companies?.length>0?
                    <div className="cpsm-ls-list">
                        {
                            companies.map((item)=>(
                                <CompanyCard nav={nav} item={item} />
                            ))
                        }
                    </div>
                    :
                    <p className="cpsm-ls-empty">
                        No Listings to show, Try changing the search query
                    </p>
            }
            
        </div>
    </div>
  )
}

export default CompaniesMain
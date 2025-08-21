import React, { useEffect, useState } from 'react'
import ReactModal from 'react-modal'
import { useSelector } from 'react-redux'
import Loader from '../../components/reusables/loader/Loader'
import { useNavigate } from 'react-router-dom'
import './adminWaitlists.css'
import toast from 'react-hot-toast'

const AdminWaitlists = () => {
    const [count,setCount]=useState(0)
    const [loading,setLoading]=useState(false)
    const actor=useSelector(state=>state.actor.value)
    const admin=useSelector(state=>state.admin.value)
    const [users,setUsers]=useState([])
    const [page,setPage]=useState(0)
    const [currItem,setCurrItem]=useState(-1)
    // const [talents,setTalents]=useState(0)
    // const [companies,setCompanies]=useState(0)

    const nav=useNavigate()

    async function getWaitlistCount(){
        try {
            setLoading(true)
            const res=await actor?.get_waitlist_size()
            console.log("waitlist count :  ",res)
            if(res?.Ok!=undefined && res!=null){
                setCount(res?.Ok)
            }
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log(error)
        }
    }

    async function getWaitlistData(){
        try {
            setLoading(true)
            const res=await actor?.get_waitlist_data(page,10)
            console.log("waitlist data :  ",res)
            if(res?.Ok!=undefined && res!=null){
                let arr1=[]
                for(let i=0;i<res?.Ok?.length;i++){
                    let item=Object.keys(res?.Ok[i])?.[0]
                    let element={}
                    if(item=="Company"){
                        element={
                            ...res?.Ok[i]?.Company?.data,
                            user_type:"c"
                        }
                        arr1.push(element)
                    }
                    if(item=="Talent"){
                        element={
                            ...res?.Ok[i]?.Talent?.data,
                            user_type:"t"
                        }
                        arr1.push(element)
                    }
                }
                console.log("final elements : ",arr1)
                setUsers([...arr1])
            }
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log(error)
        }
    }

    useEffect(()=>{
        if(!admin?.loggedIn){
            nav('/admin')
        }else{
            getWaitlistCount()
            getWaitlistData()
        }
    },[page])


  return (
    <div className='admin-wait-page'>
        <div className="awp-mainCont">
            <p className="awp-title">
                Waitlist info
            </p>
            <p className="awp-text">
                {`Total Entries  :  ${count}`}
            </p>
            <button className="awp-btn" onClick={()=>{
                getWaitlistCount()
                getWaitlistData()
            }}>
                Refresh Data
            </button>
        
            <div className="awp-listCont">
                {
                    count>0?
                    <>
                    <p className="awp-lc-text">
                        {`Displaying ${(10*(page))+1} to ${(10*page)+(users?.length||0)} out of ${count} entries, Change page number here : `}
                    </p>
                    <div className="awp-lc-btnCont">
                        <button className="awp-lc-btn mr-6" onClick={()=>{
                            if(page==0){
                                toast.error("Already on initial page")
                                return
                            }
                            setPage(page-1)
                        }}>
                            Previous
                        </button>
                        <button className="awp-lc-btn" onClick={()=>{
                            if(count<=(users?.length*(page+1))){
                                toast.error("No more entries to show")
                                return
                            }
                            setPage(page+1)
                        }}>
                            Next
                        </button>
                    </div>
                    </>
                    :
                    <></>
                }
                {
                    users?.length>0?
                    <div className="awp-list">
                        
                        {
                            users?.map((user,index)=>{
                                if(user?.user_type=="c"){
                                    return(
                                    <div className="awp-item" key={index}>
                                        <div className="awp-i-header">
                                            {`Company : ${user?.name}`}
                                            <p className="awp-ih-detail" onClick={()=>{
                                                setCurrItem(index)
                                            }}>
                                                View Details
                                            </p>
                                        </div>
                                        <div className={index==currItem?"awp-i-data":"awp-i-data hidden"}>
                                            <div className="awp-id-textCont">
                                                Preferred Subscription :
                                                <p className="awp-id-text">
                                                    {user?.subscription}
                                                </p>
                                            </div>
                                            <div className="awp-id-textCont">
                                                Email :
                                                <p className="awp-id-text">
                                                    {user?.email}
                                                </p>
                                            </div>
                                            <div className="awp-id-textCont">
                                                website :
                                                <p className="awp-id-text">
                                                    {user?.website==""?"Not provided":user?.website}
                                                </p>
                                            </div>
                                            <div className="awp-id-textCont">
                                                Head Count :
                                                <p className="awp-id-text">
                                                    {user?.head_count}
                                                </p>
                                            </div>
                                            <div className="awp-id-textCont">
                                                Location :
                                                <p className="awp-id-text">
                                                    {user?.location}
                                                </p>
                                            </div>
                                            <div className="awp-id-textCont">
                                                Industry :
                                                <p className="awp-id-text">
                                                    {user?.industry}
                                                </p>
                                            </div>
                                            <div className="awp-id-textCont">
                                                Subscribed to emails :
                                                <p className="awp-id-text">
                                                    {user?.email_sub?"Yes":"No"}
                                                </p>
                                            </div>
                                            {/* <div className="awp-id-textCont">
                                                Cancellation code :
                                                <p className="awp-id-text">
                                                    {user?.cancel}
                                                </p>
                                            </div> */}
                                        </div>
                                    </div>
                                    )
                                }else{
                                    return(
                                    <div className="awp-item" key={index}>
                                        <div className="awp-i-header">
                                        {`Talent : ${user?.name}`}
                                        <p className="awp-ih-detail" onClick={()=>{
                                            setCurrItem(index)
                                        }}>
                                                View Details
                                        </p>
                                        </div>
                                        <div className={index==currItem?"awp-i-data":"awp-i-data hidden"}>
                                            <div className="awp-id-textCont">
                                                Preferred Subscription :
                                                <p className="awp-id-text">
                                                    {user?.subscription}
                                                </p>
                                            </div>
                                            <div className="awp-id-textCont">
                                                Email :
                                                <p className="awp-id-text">
                                                    {user?.email}
                                                </p>
                                            </div>
                                            <div className="awp-id-textCont">
                                                City :
                                                <p className="awp-id-text">
                                                    {user?.city}
                                                </p>
                                            </div>
                                            <div className="awp-id-textCont">
                                                Rate :
                                                <p className="awp-id-text">
                                                    {user?.rate}
                                                </p>
                                            </div>
                                            <div className="awp-id-textCont">
                                                Role :
                                                <p className="awp-id-text">
                                                    {user?.role}
                                                </p>
                                            </div>
                                            <div className="awp-id-textCont">
                                                Experience Level :
                                                <p className="awp-id-text">
                                                    {user?.exp}
                                                </p>
                                            </div>
                                            <div className="awp-id-textCont">
                                                Availability :
                                                <p className="awp-id-text">
                                                    {user?.availability}
                                                </p>
                                            </div>
                                            <div className="awp-id-textCont">
                                                Bio :
                                                <p className="awp-id-text">
                                                    {user?.bio}
                                                </p>
                                            </div>
                                            <div className="awp-id-textCont">
                                                Want profile public :
                                                <p className="awp-id-text">
                                                    {user?.is_public?"Yes":"No"}
                                                </p>
                                            </div>
                                            <div className="awp-id-textCont">
                                                Is looking actively :
                                                <p className="awp-id-text">
                                                    {user?.looking_actively?"Yes":"No"}
                                                </p>
                                            </div>
                                            <div className="awp-id-textCont">
                                                Subscribed to emails :
                                                <p className="awp-id-text">
                                                    {user?.email_sub?"Yes":"No"}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    )
                                }
                                
                            })
                        }
                    </div>
                    
                    :
                    <p className="awp-empty">
                        No data to show 
                    </p>
                }
            </div>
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

export default AdminWaitlists
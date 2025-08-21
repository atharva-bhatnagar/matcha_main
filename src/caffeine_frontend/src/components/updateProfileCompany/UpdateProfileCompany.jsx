import React, { useMemo, useState } from 'react'
import './updateProfileComp.css'
import { MdOutlineWorkOutline } from "react-icons/md";
import ReactFlagsSelect from 'react-flags-select'
import PhoneInput from 'react-phone-input-2'
import 'react-phone-input-2/lib/style.css' 
import { IoIosInformationCircleOutline } from "react-icons/io";
import  {Switch} from 'antd'
import ReactModal from 'react-modal';
import Loader from '../reusables/loader/Loader';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { Principal } from '@dfinity/principal';
import Select from 'react-select'
import countryList from 'react-select-country-list'
import { getDownloadURL, ref, uploadBytesResumable } from 'firebase/storage';
import {v4} from 'uuid'
import { imageDB } from '../../firebaseConfig';
import { updateUser } from '../../redux/user/userSlice';

const comp_size_Arr=[
    "0 - 10",
    "11 - 50",
    "51 - 100",
    "101 - 500",
    "500 +"
]

const companyCategories = [
    "Blockchain",
    "AI",
    "Finance",
    "E-commerce",
    "Healthcare",
    "Education",
    "Gaming",
    "Marketing",
    "Cybersecurity",
    "SaaS",
    "Cloud Computing",
    "Logistics",
    "LegalTech",
    "Real Estate",
    "Telecommunications",
    "Media",
    "IoT",
    "Travel",
    "Recruitment",
    "Non-profit"
  ];
  

const UpdateProfileCompany = ({nav}) => {
    const countryOptions=useMemo(()=>countryList().getData(),[])
    const [tag,setTag]=useState("")
    const [loading,setLoading]=useState(false)
    const auth=useSelector(state=>state.auth.value)
    const actor=useSelector(state=>state.actor.value)
    const user=useSelector(state=>state.user.value)
    const [missingFields,setMissingFields]=useState([])
    const [alreadyUploaded,setAlreadyUploaded]=useState(""||user?.img?.[0])
    const [img,setImg]=useState(null||user?.img?.[0])

    const dispatch=useDispatch()

    async function uploadIMG(uri){
        return new Promise(async(resolve,reject)=>{
          const storageRef = ref(imageDB, 'userImage/' + v4());
          const uploadTask = uploadBytesResumable(storageRef,uri);
      
          uploadTask.on(
            'state_changed',
            snapshot => {
              const progress =
                (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
              console.log('Upload is ' + progress + '% done');
            },
            error => {
              console.log('Error => ', error);
              reject(new Error("Some error occured while trying to upload images"))
            },
            () => {
              getDownloadURL(uploadTask.snapshot.ref).then(async downloadURL => {
                console.log('File available at', downloadURL);
                resolve(downloadURL)
              });
            },
          );
        })
        
      };

    const [companyData,setCompanyData]=useState({
         comp_id:"prin",
         name:user.name,
         email:user.email,
         website:user.website,
         phone:user?.phone?.[0],
         location:user?.location?.[0],
         size:user?.size?.[0],
         expected_size:user?.expected_size?.[0],
         category:user?.category?.[0],
         tagline:user?.tagline?.[0],
         tags:user?.tags?.[0],
         description:user?.description?.[0],
         linked_in:user?.linked_in?.[0],
         img:"r",
         is_hiring:user?.is_hiring,
         have_remote_jobs:user?.have_remote_jobs,
         subs:"ahdsad",
         city:user?.city?.[0]
    })

    const validateEmptyCompanyData = () => {
        const emptyFields = [];
      
        Object.entries(companyData).forEach(([key, value]) => {
          if (
            value === "" ||                                
            (Array.isArray(value) && value.length === 0)   
          ) {
            emptyFields.push(key);
          }
        });

        console.log("empty : ",emptyFields)
        setMissingFields(emptyFields);
        return emptyFields.length === 0; 
      };

    async function updateCompany(){
        try {
            setLoading(true)
            // const newCompany={...companyData,tags,comp_id:Principal.fromText(auth?.principal)}
            console.log(companyData)
            
            const empty=validateEmptyCompanyData()

            if(img==null){
                setLoading(false)
                toast.error("Please choose an image before submitting")
                return
            }

            if(!empty){
                setLoading(false)
                toast.error("Please do not leave any fields empty")
                return
            }
            const websiteRegex = /^(https?:\/\/)?(www\.)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}([\/\w.-]*)*\/?$/;
            const linkedinRegex = /^(https?:\/\/)?(www\.)?linkedin\.com\/(in|company)\/[a-zA-Z0-9-_]{3,}$/;

            if(!websiteRegex.test(companyData.website)){
                setLoading(false)
                toast.error("invalid website link format")
                return
            }
            if(!linkedinRegex.test(companyData.linked_in)){
                setLoading(false)
                toast.error("invalid linkedin link format")
                return
            }
            let new_img=alreadyUploaded
            if(alreadyUploaded==""){
                new_img=await uploadIMG(img)
                setAlreadyUploaded(new_img)
            }
            
            const newCompany={
                img:[new_img],
                have_remote_jobs:companyData.have_remote_jobs,
                tagline:[companyData.tagline],
                city:[companyData.city],
                name:companyData.name,
                size:[companyData.size],
                subs:[companyData.subs],
                tags:[companyData.tags],
                job_count:0,
                description:[companyData.description],
                email:companyData.email,
                website:companyData.website,
                expected_size:[companyData.expected_size],
                comp_id:Principal.fromText(auth?.principal),
                linked_in:[companyData.linked_in],
                category:[companyData.category],
                phone:[companyData.phone],
                location:[companyData.location],
                is_hiring:companyData.is_hiring,
                email_verified:false
            }
            const res=await actor?.update_company(newCompany)
            console.log(res)
            if(res!=null && res?.Ok!=undefined){
                toast.success("Company profile updated !")
                setLoading(false)
                dispatch(updateUser({
                    ...res?.Ok,
                    user_type:"c"
                }))
                nav('/companyJobs')
                return
            }else{
                toast.error(res?.Err)
                setLoading(false)
            }
        } catch (error) {
            setLoading(false)
            toast.error("Some error occured!")
            console.log(error)
        }
      }

    const handleKeydown=(e)=>{
        const code=e.keyCode || e.which
        const newTag=tag.trim()
        if(
            (code!==13 && code!==188) || newTag.length===0
        ){
            return
        }
        setCompanyData({...companyData,tags:[...companyData.tags,newTag]})
        setTimeout(() => {
            setTag("")
        }, 0);
    }

    const deleteTag=(index)=>{
        const dupTags=[...companyData.tags]
        dupTags.splice(index,1)
        setCompanyData({...companyData,tags:dupTags})
    }

  return (
    <div className='updateprofilecomp-main'>
        <div className="upc-formcont">
            <p className="upc-fc-title">
                Find Talent on Matcha
            </p>
            <p className="upc-fc-text">
                Do you want to find candidates and expand your company? Update your profile below
            </p>
            <div className="upc-fc-sec1">
                <div className="upc-fc-sec1-inpcont">
                    <div className="upc-fc-inputcont-s1">
                        <p className="upc-fc-label-s1">Company Name</p>
                        <input 
                            type="text" 
                            className={missingFields.includes("name")?"upc-fc-inp-s1 border-red-600":"upc-fc-inp-s1"}
                            value={companyData.name}
                            onChange={(e)=>setCompanyData({...companyData,name:e.target.value})}
                        />             
                    </div>
                    <div className="upc-fc-inputcont-s1">
                        <p className="upc-fc-label-s1">Company Website</p>
                        <input 
                            type="text" 
                            className="upc-fc-inp-s1"
                            value={companyData.website}
                            onChange={(e)=>setCompanyData({...companyData,website:e.target.value})}
                        />             
                    </div>
                    <PhoneInput 
                        inputStyle={
                            missingFields?.includes("phone")?
                            {
                                width:'100%',
                                height:'55px',
                                borderColor:"red"
                            }
                            :
                            {
                                width:'100%',
                                height:'55px',
                                borderColor:"black"
                            }
                        }
                        containerStyle={{
                            marginBottom:'50px',
                            zIndex:30
                        }}
                        dropdownStyle={{
                            borderColor:'black',
                            zIndex:30
                        }}
                        country={'us'} 
                        type="text" 
                        value={companyData.phone}
                        onChange={(phone)=>setCompanyData({...companyData,phone:phone})}
                    />             

                    {/* <div className="upc-fc-inputcont-s1">
                        <p className="upc-fc-label-s1">Phone No.</p>
                        <PhoneInput country={} type="text" className="upc-fc-inp-s1" />             
                    </div> */}
                </div>
                <div className="upc-fc-sec1-imgcont">
                    <input 
                        type="file" 
                        onChange={(e)=>{
                            setImg(e.target.files[0])
                            setAlreadyUploaded("")
                        }} 
                        id='compLogo'
                        className='hidden'
                    />
                    {
                        img?
                        <img 
                            src={typeof img=="string"?img:URL.createObjectURL(img)} 
                            alt="company" 
                            className='upc-fc-compLogo'
                            onClick={()=>{
                                const item=document.querySelector('#compLogo')
                                item.click()
                            }}
                        />
                        :
                        <div 
                            className="upc-fc-logocont" 
                            onClick={()=>{
                                const item=document.querySelector('#compLogo')
                                item.click()
                            }}
                        >
                            <MdOutlineWorkOutline className='upc-fc-logoicon'/>
                        </div>
                    }
                    <p className="upc-fc-sec1-imgtext">
                        Upload the Company logo
                    </p>
                </div>
            </div>
            <div className="upc-fc-row">
                <div className="upc-fcr-selectcont">
                    <p className="upc-fcr-selectlabel">Company Size</p>
                    <select 
                        className="upc-fcr-select"
                        value={companyData.size}
                        onChange={(e)=>setCompanyData({...companyData,size:e.target.value})}
                    >
                        {
                            comp_size_Arr.map((item)=>(
                                <option className='upc-fcr-option' value={item}>
                                    {item}
                                </option>
                            ))
                        }
                    </select>             
                </div>
                <div className="upc-fcr-selectcont">
                    <p className="upc-fcr-selectlabel">Company Category</p>
                    <select 
                        className="upc-fcr-select" 
                        value={companyData.category}
                        onChange={(e)=>setCompanyData({...companyData,category:e.target.value})}
                    >
                        {
                            companyCategories.map((item)=>(
                                <option className='upc-fcr-option' value={item}>
                                    {item}
                                </option>
                            ))
                        }
                    </select>             
                </div>
            </div>
            <div className="upc-fc-taglinecont">
                <p className="upc-fc-label">Tagline</p>
                <input 
                    type="text"
                    className={missingFields?.includes("tagline")?"upc-fc-inp border-red-600":"upc-fc-inp"} 
                    value={companyData.tagline}
                    onChange={(e)=>setCompanyData({...companyData,tagline:e.target.value})}
                /> 
            </div>
            <div className="upc-fc-compdesc">
                <p className="upc-fc-label">
                    Company Description {`( ${0||companyData?.description?.length} / 1000 )`}
                </p>
                <textarea 
                    rows={8}
                    value={companyData.description}
                    onChange={(e)=>{
                        if(e.target.value.length>1000){
                            return
                        }
                        setCompanyData({...companyData,description:e.target.value})
                    }}
                    className={missingFields?.includes("description")?"upc-fc-textarea border-red-600":"upc-fc-textarea" }
                /> 
            </div>
            <div className="upc-fc-row">
                <div className="upc-fcr-selectcont">
                    <p className="upc-fc-label">Location/Country</p>
                    <select 
                        className="upc-fcr-select" 
                        value={companyData.location}
                        onChange={(e)=>setCompanyData({...companyData,location:e.target.value})}
                    >
                        {
                            countryOptions.map((item)=>(
                                <option className='upc-fcr-option' value={item.label}>
                                    {item.label}
                                </option>
                            ))
                        }
                    </select>       
                </div>
                <div className="upc-fc-ti-inpcont">
                    <p className="upc-fc-label">City Name</p>
                    <input 
                        type="text" 
                        className={missingFields?.includes("city")?"upc-fc-inp border-red-600":"upc-fc-inp"}
                        value={companyData?.city}
                        onChange={(e)=>setCompanyData({...companyData,city:e.target.value})}
                    /> 
                </div>
            </div>
            <div className="upc-fc-row">
                
                <div className="upc-fc-ti-inpcont">
                    <p className="upc-fc-label">Company LinkedIn</p>
                    <input 
                        type="text" 
                        className={missingFields?.includes("linked_in")?"upc-fc-inp border-red-600":"upc-fc-inp"}
                        value={companyData.linked_in}
                        onChange={(e)=>setCompanyData({...companyData,linked_in:e.target.value})}

                    /> 
                </div>
                <div className="upc-fcr-selectcont">
                    <p className="upc-fc-label">Expected Size Growth</p>
                    <select 
                        className="upc-fcr-select"
                        value={companyData.expected_size}
                        onChange={(e)=>setCompanyData({...companyData,expected_size:e.target.value})}
                    >
                        {
                            comp_size_Arr.map((item)=>(
                                <option className='upc-fcr-option' value={item}>
                                    {item}
                                </option>
                            ))
                        }
                    </select>       
                </div>
            </div>
            <div className="upc-fc-imptags">
                <p className="upc-fc-label">Important tags {`(${0||companyData?.tags?.length}/10)`}</p>
                <div className={missingFields?.includes("tags")?"upc-fc-inp border-red-600":"upc-fc-inp"}>
                    <div className="upc-fc-tags">
                        {
                            companyData.tags?.map((item,index)=>(

                                <div className="upc-fc-tag" key={index}>
                                    <p className="upc-fc-tagtext">
                                        {item}
                                    </p>
                                    <p className="upc-fc-tagicon" onClick={()=>deleteTag(index)}>
                                        &times;
                                    </p>
                                </div>
                            ))
                        }
                    </div>
                    <input 
                        type="text" 
                        value={tag} 
                        onChange={(e)=>setTag(e.target.value)}
                        className='upc-fc-it-inp'
                        placeholder='Enter a tag'
                        onKeyDown={(e)=>handleKeydown(e)}
                    />
                </div>
            </div>
            <div className="upc-fc-switchcont">
                <div className="upc-fc-switchrow">
                    <p className="upc-fc-switchtext">
                        Mark as open for hiring
                    </p>
                    
                    <Switch
                        className='upc-fc-switch'
                        checked={companyData?.is_hiring}
                        onChange={(checked)=>setCompanyData({...companyData,is_hiring:checked})}
                    />
                    <IoIosInformationCircleOutline 
                        className='upc-fc-switchicon'
                        title='This will determine if the company is hiring or not'
                    />
                </div>
                <div className="upc-fc-switchrow">
                    <p className="upc-fc-switchtext">
                        Mark for remote jobs
                    </p>
                    
                    <Switch
                        className='upc-fc-switch'
                        checked={companyData?.have_remote_jobs}
                        onChange={(checked)=>setCompanyData({...companyData,have_remote_jobs:checked})}
                    />
                    <IoIosInformationCircleOutline 
                        className='upc-fc-switchicon'
                        title='This specifies if the company have any remote roles or not'
                    />
                </div>
            </div>
            <div className="upc-fc-submitcont">
                <button className='upc-fc-submit' onClick={updateCompany}>
                    Complete Profile
                </button>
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

export default UpdateProfileCompany
import React, { useEffect, useMemo, useState } from 'react'
import './editProfileTalent.css'
import { IoIosInformationCircleOutline } from 'react-icons/io'
import { Switch } from 'antd'
import { MdOutlineWorkOutline } from 'react-icons/md'
import PhoneInput from 'react-phone-input-2'
import 'react-phone-input-2/lib/style.css' 
import ReactFlagsSelect from 'react-flags-select'
import { useDispatch, useSelector } from 'react-redux'
import ReactModal from 'react-modal'
import Loader from '../reusables/loader/Loader'
import toast from 'react-hot-toast'
import { Principal } from '@dfinity/principal'
import { getDownloadURL, ref, uploadBytesResumable } from 'firebase/storage'
import { imageDB } from '../../firebaseConfig'
import countryList from 'react-select-country-list'
import { v4 } from 'uuid'
import { updateUser } from '../../redux/user/userSlice'
import {BucketCanister,Uploader} from '@ldclabs/ic_oss_ts'

const jobCategories = [
  "Web Developer",
  "App Developer",
  "UI/UX Designer",
  "Data Analyst",
  "Product Manager",
  "Project Manager",
  "Blockchain Developer",
  "AI/ML Engineer",
  "Cybersecurity Specialist",
  "Frontend Developer",
  "Backend Developer",
  "DevOps Engineer",
  "Content Writer",
  "Graphic Designer",
  "Digital Marketer",
  "QA / Test Engineer",
  "Customer Support",
  "Sales Executive",
  "HR / Talent Acquisition",
  "Business Analyst"
];
const dev_jobs=[
  "Web Developer",
  "App Developer",
  "Data Analyst",
  "Blockchain Developer",
  "AI/ML Engineer",
  "Cybersecurity Specialist",
  "Frontend Developer",
  "Backend Developer",
  "DevOps Engineer",
  "Digital Marketer",
  "QA / Test Engineer",
]

const availability=[
  "open to offers",
  "actively seeking",
  "not available"
]

const experienceLevels = [
  "Fresher (0 years)",
  "Less than 1 year",
  "1 - 2 years",
  "2 - 3 years",
  "3 - 5 years",
  "5 - 7 years",
  "7 - 10 years",
  "10 - 12 years",
  "12 - 15 years",
  "15+ years"
];

const annualSalaryRanges = [
  "Below $10,000",
  "$10,000 - $20,000",
  "$20,000 - $40,000",
  "$40,000 - $60,000",
  "$60,000 - $80,000",
  "$80,000 - $100,000",
  "$100,000 - $150,000",
  "$150,000 - $200,000",
  "$200,000 - $300,000",
  "Above $300,000"
];


const EditProfileTalent = ({nav}) => {
const countryOptions=useMemo(()=>countryList().getData(),[])
  const [img,setImg]=useState(null)
  const [skill,setSkill]=useState("")
  const [pf,setPf]=useState("")
  const [github,setGithub]=useState("")
  const [resume,setResume]=useState(null)
  const [rsMetadata,setRsMetadata]=useState(null)
  const [loading,setLoading]=useState(false)
  const user=useSelector(state=>state.user.value)
  const actor=useSelector(state=>state.actor.value)
  const auth=useSelector(state=>state.auth.value)
  const [missingFields,setMissingFields]=useState([])
  const [alreadyUploadedIMG,setAlreadyUploadedIMG]=useState("")
  const [alreadyUploadedRES,setAlreadyUploadedRES]=useState("")
  const bucket=useSelector(state=>state.bucket.value)
  const dispatch=useDispatch()
  useEffect(()=>{
    if(auth?.principal==""){
        nav('/')
    }
  },[])

  const fileToUint8Array = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsArrayBuffer(file);
      reader.onload = () => resolve(new Uint8Array(reader.result));
      reader.onerror = (error) => reject(error);
    });

  const handleResumeChange = (event) => {
    const file = event.target.files[0];
    setResume(file)
    setRsMetadata({
        parent:0, 
        name: file.name,
        contentType: file.type,
        content: null, // Content will be set in handleUpload
      });
  };

  async function uploadResume(){
    // return new Promise(async(resolve,reject)=>{
        try{
            const fileContent=await fileToUint8Array(resume)
            const uploader = new Uploader(bucket)
            let file={
                ...rsMetadata,
                content:fileContent
            }
            const result = await uploader.upload(file, (progress) => {
                console.log(`Upload ${file.name}:`, progress)
              })
          
              console.log(`Uploaded ${file.name}:`, result)
        }catch(err){
            console.log("rejected in catch : ",err)
            reject(new Error(err))
        }
        
    // })
}

  const [userData,setUserData]=useState({
    talent_id:"prin",
    fname:user?.fname,
    lname:user?.lname,
    email:user?.email,
    phone:"",
    location:countryOptions[0]?.label,
    position_title:"",
    skills:[],
    job_category:jobCategories[0],
    bio:"",
    city:"",
    availability:availability[0],
    pref_job_category:jobCategories[0],
    salary_range:annualSalaryRanges[0],
    experience:experienceLevels[0],
    portfolio:[],
    linked_in:"",
    attachments:[123],
    subs:"dfds",
    is_public:true,
    remote_only:true
  })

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

  const validateEmptyTalentData = () => {
    const emptyFields = [];
  
    Object.entries(userData).forEach(([key, value]) => {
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

  async function updateTalent(){
    try {
        setLoading(true)
        console.log(userData)

        const empty=validateEmptyTalentData()

        if(img==null){
            setLoading(false)
            toast.error("Please choose an image before submitting")
            return
        }
        if(resume==null){
            setLoading(false)
            toast.error("Please choose a resume before submitting")
            return
        }

        if(!empty){
            setLoading(false)
            toast.error("Please do not leave any fields empty")
            return
        }
        

        
        const websiteRegex = /^(https?:\/\/)?(www\.)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}([\/\w.-]*)*\/?$/;
        const linkedinRegex = /^(https?:\/\/)?(www\.)?linkedin\.com\/(in|company)\/[a-zA-Z0-9-_]{3,}$/;

        if(dev_jobs.includes(userData?.job_category)){
            if(github==""){
                setLoading(false)
                setMissingFields([...missingFields,"github"])
                toast.error("Please do not leave your github empty")
                return
            }
            if(!websiteRegex.test(github)){
                setLoading(false)
                toast.error("invalid github link format")
                return
            }
        }

        
        if(!linkedinRegex.test(userData.linked_in)){
            setLoading(false)
            toast.error("invalid linkedin link format")
            return
        }

        let new_img=alreadyUploadedIMG
        if(alreadyUploadedIMG==""){
            new_img=await uploadIMG(img)
            setAlreadyUploadedIMG(new_img)
        }
        let new_resume=alreadyUploadedRES
        if(alreadyUploadedRES==""){
            new_resume=await uploadIMG(img)
            setAlreadyUploadedRES(new_img)
        }

        const newTalent={
            img:[new_img],
            bio:[userData.bio],
            fname:userData.fname,
            lname:userData.lname,
            email:userData.email,
            experience:[userData.experience],
            resume:[new_resume],
            is_public:userData.is_public,
            remote_only:userData.remote_only,
            position_title:[userData.position_title],
            city:[userData.city],
            subs:["ans"],
            salary_range:[userData.salary_range],
            availability:[userData.availability],
            linked_in:[userData.linked_in],
            job_category:[userData.job_category],
            phone:[userData.phone],
            talent_id:Principal.fromText(auth?.principal),
            skills:[userData.skills],
            portfolios:[userData.portfolio],
            pref_job_category:[userData.pref_job_category],
            location:[userData.location],
            attachments:[[]],
            github:[github],
            email_verified:false
        }
        const res=await actor?.update_talent(newTalent)
            console.log(res)
            if(res!=null && res?.Ok!=undefined){
                toast.success("Talent profile complete !")
                setLoading(false)
                dispatch(updateUser({
                    ...res?.Ok,
                    user_type:"t"
                }))
                nav('/talentApplications')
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

  const handleSkillKeydown=(e)=>{
    const code=e.keyCode || e.which
    const newSkill=skill.trim()
    if(
        (code!==13 && code!==188) || skill.length===0
    ){
        return
    }
    setUserData({...userData,skills:[...userData.skills,skill]})
    setTimeout(() => {
        setSkill("")
    }, 0);
}

const deleteSkillTag=(index)=>{
    const dupTags=[...userData.skills]
    dupTags.splice(index,1)
    setUserData({...userData,skills:dupTags})
}

const handlePortfolioKeydown=(e)=>{
    const code=e.keyCode || e.which
    const newPortfolio=pf.trim()
    const websiteRegex = /^(https?:\/\/)?(www\.)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}([\/\w.-]*)*\/?$/;

    
    if(
        (code!==13 && code!==188) || pf.length===0
    ){
        return
    }
    if(!websiteRegex.test(newPortfolio)){
        toast.error("Invalid portfolio link")
        return
    }
    setUserData({...userData,portfolio:[...userData.portfolio,pf]})
    setTimeout(() => {
        setPf("")
    }, 0);
}

const deletePortfolioTag=(index)=>{
    const dupTags=[...userData.portfolio]
    dupTags.splice(index,1)
    setUserData({...userData,portfolio:dupTags})
}

  return (
  <div className='editprofiletalent-main'>
    <div className="ept-formcont">
        <p className="ept-fc-title">
            Build the career you deserve
        </p>
        <p className="ept-fc-text">
            Do you want to find a job and fats-tack your career opportunities? Complete your profile below
        </p>
        <div className="ept-fc-sec1">
                <div className="ept-fc-sec1-inpcont">
                    <div className="ept-fc-inputcont-s1">
                        <p className="ept-fc-label-s1">First Name</p>
                        <input 
                            type="text" 
                            className={missingFields.includes("fname")?"ept-fc-inp-s1 border-red-600":"ept-fc-inp-s1"}
                            value={userData?.fname}
                            onChange={(e)=>setUserData({...userData,fname:e.target.value})}
                         />             
                    </div>
                    <div className="ept-fc-inputcont-s1">
                        <p className="ept-fc-label-s1">Last Name</p>
                        <input 
                            type="text" 
                            className={missingFields.includes("lname")?"ept-fc-inp-s1 border-red-600":"ept-fc-inp-s1"}
                            value={userData?.lname}
                            onChange={(e)=>setUserData({...userData,lname:e.target.value})}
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
                        value={userData.phone}
                        onChange={(phone)=>setUserData({...userData,phone:phone})}
                    />             
                </div>
                <div className="ept-fc-sec1-imgcont">
                    <input 
                        type="file" 
                        onChange={(e)=>{setImg(e.target.files[0])}} 
                        id='profLogo'
                        className='hidden'
                    />
                    {
                        img?
                        <img 
                            src={URL.createObjectURL(img)} 
                            alt="profile" 
                            className='ept-fc-profLogo'
                            onClick={()=>{
                                const item=document.querySelector('#profLogo')
                                item.click()
                            }}
                        />
                        :
                        <div 
                            className="ept-fc-logocont" 
                            onClick={()=>{
                                const item=document.querySelector('#profLogo')
                                item.click()
                            }}
                        >
                            <MdOutlineWorkOutline className='ept-fc-logoicon'/>
                        </div>
                    }
                    <p className="ept-fc-sec1-imgtext">
                        Choose a Profile picture
                    </p>
                </div>
        </div>
        <div className="ept-fc-row">
                <div className="ept-fc-ti-inpcont">
                    <p className="ept-fc-label">Position Title</p>
                    <input 
                        type="text" 
                        className={missingFields.includes("position_title")?"ept-fc-inp border-red-600":"ept-fc-inp"} 
                        value={userData.position_title}
                        onChange={(e)=>setUserData({...userData,position_title:e.target.value})}
                    /> 
                </div>
                <div className="ept-fcr-selectcont">
                    <p className="ept-fcr-selectlabel">Job Category</p>
                    <select 
                        className="ept-fcr-select"
                        value={userData.job_category}
                        onChange={(e)=>setUserData({...userData,job_category:e.target.value})}
                    >
                        {
                            jobCategories.map((item)=>(
                                <option className='ept-fcr-option' value={item}>
                                    {item}
                                </option>
                            ))
                        }
                    </select>             
                </div>
        </div>
        <div className="ept-fc-imptags">
                <p className="ept-fc-label">Skills {`(${userData.skills.length}/10)`}</p>
                <div className={missingFields?.includes("skills")?"epc-fc-inp border-red-600":"epc-fc-inp"}>
                    <div className="ept-fc-tags">
                        {
                            userData.skills?.map((item,index)=>(

                                <div className="ept-fc-tag" key={index}>
                                    <p className="ept-fc-tagtext">
                                        {item}
                                    </p>
                                    <p className="ept-fc-tagicon" onClick={()=>deleteSkillTag(index)}>
                                        &times;
                                    </p>
                                </div>
                            ))
                        }
                    </div>
                    <input 
                        type="text" 
                        value={skill} 
                        onChange={(e)=>{
                            if(userData?.skills?.length>=10){
                                toast.error("Cannot add more skills")
                                return
                            }
                            setSkill(e.target.value)
                        }}
                        className='ept-fc-it-inp'
                        placeholder='Enter a tag'
                        onKeyDown={(e)=>handleSkillKeydown(e)}
                    />
                </div>
        </div>
        <div className="ept-fc-compdesc">
                <p className="ept-fc-label">
                    Bio {`( ${userData.bio.length} / 500 )`}
                </p>
                <textarea 
                    rows={8}
                    value={userData.bio}
                    onChange={(e)=>{
                        if(e.target.value.length>500){
                            return
                        }
                        setUserData({...userData,bio:e.target.value})
                    }}
                    className={missingFields?.includes("bio")?"epc-fc-textarea border-red-600":"epc-fc-textarea"} 
                /> 
        </div>
        <div className="ept-fc-row">
                <div className="ept-fcr-selectcont">
                    <p className="ept-fc-label">Location/Country</p>
                    <select 
                        className="epc-fcr-select" 
                        value={userData.location}
                        onChange={(e)=>setUserData({...userData,location:e.target.value})}
                    >
                        {
                            countryOptions.map((item)=>(
                                <option className='epc-fcr-option' value={item.label}>
                                    {item.label}
                                </option>
                            ))
                        }
                    </select> 
                </div>
                <div className="ept-fc-ti-inpcont">
                    <p className="ept-fc-label">City</p>
                    <input 
                        type="text" 
                        className={missingFields?.includes("city")?"epc-fc-inp border-red-600":"epc-fc-inp"}
                        value={userData.city}
                        onChange={(e)=>setUserData({...userData,city:e.target.value})}
                    /> 
                </div>
        </div>
        <div className="ept-fc-row">
                 <div className="ept-fcr-selectcont">
                    <p className="ept-fcr-selectlabel">Availability</p>
                    <select 
                        className="ept-fcr-select" 
                        value={userData.availability}
                        onChange={(e)=>setUserData({...userData,availability:e.target.value})}
                    >
                        {
                            availability.map((item)=>(
                                <option className='ept-fcr-option' value={item}>
                                    {item}
                                </option>
                            ))
                        }
                    </select>             
                </div>
                <div className="ept-fcr-selectcont">
                    <p className="ept-fcr-selectlabel">Preferred Job Type</p>
                    <select 
                        className="ept-fcr-select"  
                        value={userData.pref_job_category}
                        onChange={(e)=>setUserData({...userData,pref_job_category:e.target.value})}
                    >
                        {
                            jobCategories.map((item)=>(
                                <option className='ept-fcr-option' value={item}>
                                    {item}
                                </option>
                            ))
                        }
                    </select>             
                </div>
        </div>
        <div className="ept-fc-row">
                 <div className="ept-fcr-selectcont">
                    <p className="ept-fcr-selectlabel">Salary Range (annual)</p>
                    <select 
                        className="ept-fcr-select" 
                        value={userData.salary_range}
                        onChange={(e)=>setUserData({...userData,salary_range:e.target.value})}
                    >
                        {
                            annualSalaryRanges.map((item)=>(
                                <option className='ept-fcr-option' value={item}>
                                    {item}
                                </option>
                            ))
                        }
                    </select>             
                </div>
                <div className="ept-fcr-selectcont">
                    <p className="ept-fcr-selectlabel">Years of Experience</p>
                    <select 
                        className="ept-fcr-select" 
                        value={userData.experience}
                        onChange={(e)=>setUserData({...userData,experience:e.target.value})}
                    >
                        {
                            experienceLevels.map((item)=>(
                                <option className='ept-fcr-option' value={item}>
                                    {item}
                                </option>
                            ))
                        }
                    </select>             
                </div>
        </div>
        <div className="ept-fc-row">
                <div className="ept-fc-ti-inpcont">
                    <p className="ept-fc-label">Resume (only pdf, docs allowed)</p>
                    <div 
                      type="text" 
                      className="ept-fc-inp cursor-pointer" 
                      onClick={()=>{
                        const item=document.querySelector('#resume-file')
                        item.click()
                      }}
                    >
                      {
                        resume?
                        resume?.name
                        :
                        "Upload Resume"
                      }
                    </div>
                    <input 
                      className='hidden' 
                      type="file" 
                      id='resume-file' 
                      onChange={(e)=>handleResumeChange(e)}
                    />
                </div>
                
                <div className="ept-fc-ti-inpcont">
                    <p className="ept-fc-label">LinkedIn</p>
                    <input 
                        type="text" 
                        className={missingFields?.includes("linked_in")?"epc-fc-inp border-red-600":"epc-fc-inp"}
                        value={userData.linked_in}
                        onChange={(e)=>setUserData({...userData,linked_in:e.target.value})}
                     /> 
                </div>
        </div>
        <div className="ept-fc-imptags">
                <p className="ept-fc-label">Portfolio {`(${userData.portfolio.length}/5)`}</p>
                <div className={missingFields?.includes("portfolio")?"epc-fc-inp border-red-600":"epc-fc-inp"}>
                    <div className="ept-fc-tags">
                        {
                            userData.portfolio?.map((item,index)=>(

                                <div className="ept-fc-tag" key={index}>
                                    <p className="ept-fc-tagtext">
                                        {item}
                                    </p>
                                    <p className="ept-fc-tagicon" onClick={()=>deletePortfolioTag(index)}>
                                        &times;
                                    </p>
                                </div>
                            ))
                        }
                    </div>
                    <input 
                        type="text" 
                        value={pf} 
                        onChange={(e)=>{
                            if(userData?.portfolio?.length>=5){
                                toast.error("Cannot add more portfolios")
                                return
                            }
                            setPf(e.target.value)
                        }}
                        className='ept-fc-it-inp'
                        placeholder='Enter a tag'
                        onKeyDown={(e)=>handlePortfolioKeydown(e)}
                    />
                </div>
        </div>
        {
            dev_jobs.includes(userData?.job_category)?
                <div className="ept-fc-row">
                        <div className="ept-fc-ti-inpcont">
                            <p className="ept-fc-label">Github</p>
                            <input 
                                type="text" 
                                className={missingFields?.includes("github")?"epc-fc-inp border-red-600":"epc-fc-inp"} 
                                title='Compulsary for developers' 
                                value={github}
                                onChange={(e)=>setGithub(e.target.value)}
                            /> 
                        </div>    
                </div>
                :
                <></>
        }
        
       
        
        <div className="ept-fc-switchcont">
                <div className="ept-fc-switchrow">
                    <p className="ept-fc-switchtext">
                        Set Profile Public
                    </p>
                    
                    <Switch
                        className='ept-fc-switch'
                        checked={userData?.is_public}
                        onChange={(checked)=>setUserData({...userData,is_public:checked})}
                    />
                    <IoIosInformationCircleOutline 
                        className='ept-fc-switchicon'
                        title='This will determine if your profile will be shown to others or not'
                    />
                </div>
                <div className="ept-fc-switchrow">
                    <p className="ept-fc-switchtext">
                        Remote Only jobs?
                    </p>
                    
                    <Switch
                        className='ept-fc-switch'
                        checked={userData?.remote_only}
                        onChange={(checked)=>setUserData({...userData,remote_only:checked})}
                    />
                    <IoIosInformationCircleOutline 
                        className='ept-fc-switchicon'
                        title='Option for people only looking for remote jobs'
                    />
                </div>
        </div>

        {/* <div className="ept-fc-attachmentcont">
          <div className="ept-fc-ac-textcont">
            <span>
              <p className="ept-fc-ac-title">
                Add other attachments 
              </p>
              <IoIosInformationCircleOutline 
                className='ept-fc-ac-title'
                title='You can attach here files like recommendation letters, certificates etc.'
              />
            </span>
            
            <p className="ept-fc-ac-title2">
              Allowed under 3mb (pdf,doc,png,jpg)   
            </p>
          </div>
          <button className='ept-fc-ac-addbtn'>
            Add Attachment
          </button>
          <div className="ept-fc-ac-hr">a</div>
          <div className="ept-fc-ac-attachlist">
                  {
                    attachments.map((item,index)=>(
                      <p className="ept-fc-ac-attach">
                        {`attachment${index+1}.pdf`}
                      </p>
                    ))
                  }
          </div>
        </div> */}
        <div className="ept-fc-submitcont">
            <button className='ept-fc-submit' onClick={updateTalent}>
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

export default EditProfileTalent
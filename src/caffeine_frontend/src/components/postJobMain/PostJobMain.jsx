import React, { useEffect, useMemo, useState } from 'react'
import './postJobMain.css'
import Loader from '../reusables/loader/Loader'
import ReactModal from 'react-modal'
import { getDownloadURL, ref, uploadBytesResumable } from 'firebase/storage'
import { imageDB } from '../../firebaseConfig'
import countryList from 'react-select-country-list'
import { v4 } from 'uuid'
import { IoIosInformationCircleOutline } from 'react-icons/io'
import { Switch } from 'antd'
import { MdOutlineWorkOutline } from 'react-icons/md'
import PhoneInput from 'react-phone-input-2'
import 'react-phone-input-2/lib/style.css' 
import toast from 'react-hot-toast'
import { useDispatch, useSelector } from 'react-redux'
import { Principal } from '@dfinity/principal'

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

const working=[
    "Full-Time",
    "Part-Time",
    "Internship"
]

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

const PostJobMain = ({nav}) => {
    const countryOptions=useMemo(()=>countryList().getData(),[])
    const [skill,setSkill]=useState("")
    const [loading,setLoading]=useState(false)
    const user=useSelector(state=>state.user.value)
    const actor=useSelector(state=>state.actor.value)
    const auth=useSelector(state=>state.auth.value)
    const [missingFields,setMissingFields]=useState([])
    const dispatch=useDispatch()

    useEffect(()=>{
        if(auth?.principal==""){
            nav('/')
        }
    },[])

    const [JobData,setJobData]=useState({
        work_hrs:working[0],
        salary:annualSalaryRanges[0],
        exp_req:experienceLevels[0],
        desc:"",
        open:true,
        add_benefits:"",
        app_count:0,
        comp_id:"prin",
        job_id:"nas",
        is_remote:true,
        category:jobCategories[0],
        key_resp:"",
        valid_time:122121,
        pos_title:"",
        opt_req:"",
        skills:[],
        location:countryOptions[0]?.label
    })

    const validateEmptyJobData = () => {
        const emptyFields = [];
      
        Object.entries(JobData).forEach(([key, value]) => {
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

      async function createJob(){
        try {
            setLoading(true)
            console.log(JobData)

            const empty=validateEmptyJobData()

            if(!empty){
                setLoading(false)
                toast.error("Please do not leave any fields empty")
                return
            }

            let newJob={
                ...JobData,
                comp_id:Principal.fromText(auth?.principal)
            }
            console.log(newJob)

            const res=await actor?.create_job(newJob)
            if(res!=null && res?.Ok!=undefined){
                toast.success("Job posted successfully")
                setLoading(false)
                nav('/companyJobs')
                return
            }else{
                toast.error(res?.Err)
                setLoading(false)
            }

        } catch (error) {
            setLoading(false)
            toast.error("Some error occured!")
        }
      }

      const handleKeydown=(e)=>{
        const code=e.keyCode || e.which
        const newTag=skill.trim()
        if(
            (code!==13 && code!==188) || newTag.length===0
        ){
            return
        }
        setJobData({...JobData,skills:[...JobData.skills,newTag]})
        setTimeout(() => {
            setSkill("")
        }, 0);
    }

    const deleteTag=(index)=>{
        const dupTags=[...JobData.skills]
        dupTags.splice(index,1)
        setJobData({...JobData,skills:dupTags})
    }


  return (
    <div className='postjob-main'>
        <div className="pj-formcont">
            <p className="pj-fc-title">
                Post Jobs and Find Talents on Matcha
            </p>
            <p className="pj-fc-text">
                Complete the form to post your job
            </p>
            <div className="pj-fc-row">
                <div className="pj-fc-ti-inpcont">
                    <p className="pj-fc-label">Position Title</p>
                    <input 
                        type="text" 
                        className={missingFields.includes("pos_title")?"pj-fc-inp border-red-600":"pj-fc-inp"} 
                        value={JobData.pos_title}
                        onChange={(e)=>setJobData({...JobData,pos_title:e.target.value})}
                    /> 
                </div>
                <div className="pj-fcr-selectcont">
                    <p className="pj-fcr-selectlabel">Experience Required (in years)</p>
                    <select 
                        className="pj-fcr-select"
                        value={JobData.exp_req}
                        onChange={(e)=>setJobData({...JobData,exp_req:e.target.value})}
                    >
                        {
                            experienceLevels.map((item)=>(
                                <option className='pj-fcr-option' value={item}>
                                    {item}
                                </option>
                            ))
                        }
                    </select>             
                </div>
            </div>
            <div className="pj-fc-row">
            <div className="pj-fcr-selectcont">
                    <p className="pj-fcr-selectlabel">Location / Country</p>
                    <select 
                        className="pj-fcr-select"
                        value={JobData.location}
                        onChange={(e)=>setJobData({...JobData,location:e.target.value})}
                    >
                        {
                            countryOptions.map((item)=>(
                                <option className='pj-fcr-option' value={item.label}>
                                    {item.label}
                                </option>
                            ))
                        }
                    </select>             
                </div>
                <div className="pj-fcr-selectcont">
                    <p className="pj-fcr-selectlabel">Working Hours</p>
                    <select 
                        className="pj-fcr-select"
                        value={JobData.work_hrs}
                        onChange={(e)=>setJobData({...JobData,work_hrs:e.target.value})}
                    >
                        {
                            working.map((item)=>(
                                <option className='pj-fcr-option' value={item}>
                                    {item}
                                </option>
                            ))
                        }
                    </select>             
                </div>
               
            </div>
            <div className="pj-fc-imptags">
                <p className="pj-fc-label">Skills Required{`(${JobData.skills.length}/10)`}</p>
                <div className={missingFields?.includes("skills")?"epc-fc-inp border-red-600":"epc-fc-inp"}>
                    <div className="pj-fc-tags">
                        {
                            JobData.skills?.map((item,index)=>(

                                <div className="pj-fc-tag" key={index}>
                                    <p className="pj-fc-tagtext">
                                        {item}
                                    </p>
                                    <p className="pj-fc-tagicon" onClick={()=>deleteTag(index)}>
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
                            if(JobData?.skills?.length>=10){
                                toast.error("Cannot add more skills")
                                return
                            }
                            setSkill(e.target.value)
                        }}
                        className='pj-fc-it-inp'
                        placeholder='Enter a skill'
                        onKeyDown={(e)=>handleKeydown(e)}
                    />
                </div>
            </div>
            <div className="pj-fc-row">
            <div className="pj-fcr-selectcont">
                    <p className="pj-fcr-selectlabel">Salary Range</p>
                    <select 
                        className="pj-fcr-select"
                        value={JobData.salary}
                        onChange={(e)=>setJobData({...JobData,salary:e.target.value})}
                    >
                        {
                            annualSalaryRanges.map((item)=>(
                                <option className='pj-fcr-option' value={item}>
                                    {item}
                                </option>
                            ))
                        }
                    </select>             
                </div>
                <div className="pj-fcr-selectcont">
                    <p className="pj-fcr-selectlabel">Position Category</p>
                    <select 
                        className="pj-fcr-select"
                        value={JobData.category}
                        onChange={(e)=>setJobData({...JobData,category:e.target.value})}
                    >
                        {
                            jobCategories.map((item)=>(
                                <option className='pj-fcr-option' value={item}>
                                    {item}
                                </option>
                            ))
                        }
                    </select>             
                </div>
            </div>
            <div className="pj-fc-compdesc">
                <p className="pj-fc-label">
                    Job Description {`( ${JobData.desc.length} / 500 )`}
                </p>
                <textarea 
                    rows={8}
                    value={JobData.desc}
                    onChange={(e)=>{
                        if(e.target.value.length>500){
                            return
                        }
                        setJobData({...JobData,desc:e.target.value})
                    }}
                    className={missingFields?.includes("desc")?"epc-fc-textarea border-red-600":"epc-fc-textarea"} 
                /> 
        </div>
        <div className="pj-fc-compdesc">
                <p className="pj-fc-label">
                    Key Responsibilities {`( ${JobData.key_resp.length} / 500 )`}
                </p>
                <textarea 
                    rows={8}
                    value={JobData.key_resp}
                    onChange={(e)=>{
                        if(e.target.value.length>500){
                            return
                        }
                        setJobData({...JobData,key_resp:e.target.value})
                    }}
                    className={missingFields?.includes("key_resp")?"epc-fc-textarea border-red-600":"epc-fc-textarea"} 
                /> 
        </div>
        <div className="pj-fc-compdesc">
                <p className="pj-fc-label">
                    Other Requirements {`( ${JobData.opt_req.length} / 500 )`}
                </p>
                <textarea 
                    rows={8}
                    value={JobData.opt_req}
                    onChange={(e)=>{
                        if(e.target.value.length>500){
                            return
                        }
                        setJobData({...JobData,opt_req:e.target.value})
                    }}
                    className={missingFields?.includes("opt_req")?"epc-fc-textarea border-red-600":"epc-fc-textarea"} 
                /> 
        </div>
            <div className="pj-fc-compdesc">
                <p className="pj-fc-label">
                    Additional Benefits {`( ${JobData.add_benefits.length} / 500 )`}
                </p>
                <textarea 
                    rows={8}
                    value={JobData.add_benefits}
                    onChange={(e)=>{
                        if(e.target.value.length>500){
                            return
                        }
                        setJobData({...JobData,add_benefits:e.target.value})
                    }}
                    className={missingFields?.includes("add_benefits")?"epc-fc-textarea border-red-600":"epc-fc-textarea"} 
                /> 
            </div>
            <div className="pj-fc-switchcont">
                <div className="pj-fc-switchrow">
                    <p className="pj-fc-switchtext">
                        Mark as Open for hiring
                    </p>
                    
                    <Switch
                        className='pj-fc-switch'
                        checked={JobData?.open}
                        onChange={(checked)=>setJobData({...JobData,open:checked})}
                    />
                    <IoIosInformationCircleOutline 
                        className='pj-fc-switchicon'
                        title='This will determine if your job will be shown as open for application or not'
                    />
                </div>
                <div className="pj-fc-switchrow">
                    <p className="pj-fc-switchtext">
                        Mark for remote jobs
                    </p>
                    
                    <Switch
                        className='pj-fc-switch'
                        checked={JobData?.is_remote}
                        onChange={(checked)=>setJobData({...JobData,is_remote:checked})}
                    />
                    <IoIosInformationCircleOutline 
                        className='pj-fc-switchicon'
                        title='Option for jobs accpjing only remote candidates'
                    />
                </div>
            </div>
            <div className="pj-fc-submitcont">
                <button className='pj-fc-submit' onClick={createJob}>
                    Post Job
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

export default PostJobMain
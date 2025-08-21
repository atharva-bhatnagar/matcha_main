import React, { useEffect, useState } from 'react'
import './subsCompany.css'
import { FaCircleCheck, FaRegEnvelope } from "react-icons/fa6";
import { ImCross } from "react-icons/im";
import ReactModal from 'react-modal';
import SubsCompLearnMore from './SubsCompLearnMore';
import { useDispatch, useSelector } from 'react-redux';
import Loader from '../reusables/loader/Loader';
import {toast} from 'react-hot-toast'
import { updateUser } from '../../redux/user/userSlice';
import PaymentOptions from './modals/PaymentOptions';
import PaymentModal from './modals/PaymentModal';
import { AiFillDollarCircle } from "react-icons/ai";
import { CgInfinity } from "react-icons/cg";
import { SiBitcoinsv } from "react-icons/si";
import { MdOutlineCreditCard } from 'react-icons/md';
import { BiSolidGhost } from "react-icons/bi";

const options=[
    {
        value:'icp',
        text:"ICP",
        icon:<CgInfinity className='cpom-icon'/>
    },
    {
        value:'ckbtc',
        text:"ckBTC",
        icon:<SiBitcoinsv className='cpom-icon'/>
    },
    {
        value:'ckusdc',
        text:"ckUSDC",
        icon:<AiFillDollarCircle className='cpom-icon'/>
    },
    {
        value:'sol',
        text:"Phantom Wallet",
        icon:<BiSolidGhost className='cpom-icon'/>
    },    
]

const packageTypes=[
    {
        title:"Free",
        desc:"Choose this package for mild usage",
        price:0
    },
    {
        title:"Pro",
        desc:"Choose this package for mild usage",
        price:29
    },
    {
        title:"Pro",
        desc:"Choose this package for extensive benefits",
        price:1
    }
]

const free=[
    {
        title:"Job Listings",
        text:"1 job listing per month, live for 2 weeks.",
        value:true
    },
    {
        title:"Applicants per Job",
        text:"Max 5 applicants can apply to job listings",
        value:true
    },
    {
        title:"Company Branding Page",
        text:"Basic info only",
        value:true
    },
    {
        title:"Message Talent",
        text:"Cannot message talent",
        value:false
    },
    {
        title:"Invite Freelancers",
        text:"Cannot invite freelancers",
        value:false
    },
    {
        title:"Verification Status",
        text:"No verification tick.",
        value:false
    },
    {
        title:"Featured Job Posting",
        text:"No featured jobs",
        value:false
    },
    {
        title:"Access PoH",
        text:"No access to Proof of Humanity verification",
        value:false
    },
    {
        title:"Analytics",
        text:"No analytics",
        value:false
    },
]

const pro=[
    {
        title:"Job Listings",
        text:"3 active listings per month, live for 6 weeks each",
        value:true
    },
    {
        title:"Applicants per Job",
        text:"Max 10 applicants can apply to job listings",
        value:true
    },
    {
        title:"Company Branding Page",
        text:"Enhanced branding (reviews, extended about section - coming soon)",
        value:true
    },
    {
        title:"Message Talent",
        text:"Can message applicants but can not message talent that has not applied",
        value:true
    },
    {
        title:"Invite Freelancers",
        text:"Can invite freelancers to applys",
        value:true
    },
    {
        title:"Verification Status",
        text:"Silver verification tick",
        value:true
    },
    {
        title:"Featured Job Posting",
        text:"Job listings will appear in Featured section",
        value:true
    },
    {
        title:"Access PoH",
        text:"Optional Proof of Humanity verification (coming soon)",
        value:true
    },
    {
        title:"Analytics",
        text:"Basic analytics (coming soon)",
        value:true
    },
]

const premium=[
    {
        title:"Job Listings",
        text:"Unlimited active job listings, live for 3 months each",
        value:true
    },
    {
        title:"Applicants per Job",
        text:"Unlimited number of applicants can apply to job listings",
        value:true
    },
    {
        title:"Company Branding Page",
        text:"Full custom page (reviews, logo, customizable branding - coming soon)",
        value:true
    },
    {
        title:"Message Talent",
        text:"Can message all talent anytime, even without active job listings",
        value:true
    },
    {
        title:"Invite Freelancers",
        text:"Can invite freelancers to apply",
        value:true
    },
    {
        title:"Verification Status",
        text:"Gold verification tick",
        value:true
    },
    {
        title:"Featured Job Posting",
        text:"Job listings will appear in Featured section and will recieve a boost to rank higher",
        value:true
    },
    {
        title:"Access PoH",
        text:"Optional Proof of Humanity verification (coming soon)",
        value:true
    },
    {
        title:"Analytics",
        text:"Advanced analytics (coming soon)",
        value:true
    },
]


const SubsCompany = ({nav}) => {
    const [openLearn,setOpenLearn]=useState(false)
    const user=useSelector(state=>state.user.value)
    const actor=useSelector(state=>state.actor.value)
    const [loading,setLoading]=useState(false)
    const [openOptions,setOpenOptions]=useState(false)
    const [openPayment,setOpenPayments]=useState(false)
    const [option,setOption]=useState(options[0].value)
    const [price,setPrice]=useState(0)
    const [sub,setSub]=useState("")
    const dispatch=useDispatch()
    const auth=useSelector(state=>state.auth.value)

    useEffect(()=>{
        if(auth?.principal==""){
            nav('/')
        }
    },[])

    async function UpgradeSubscription(){
        try {
            setLoading(true)
            const res=await actor?.update_company_sub("free",{ICP:null})
            console.log(res)
            if(res!=null && res?.Ok!=undefined){
                toast.success("Subscription Updated successfully")
                setLoading(false)
                let user={
                    ...res?.Ok,
                    user_type:"c"
                }
                dispatch(updateUser(user))
                if(user?.location?.length==0){
                    nav('/companyProfileEdit')
                }
            }else{
                setLoading(false)
                toast.error(res?.Err)
            }
        } catch (error) {
            setLoading(false)
            console.log(error)
        }
    }

    async function UpgradePaidSubscription(pay_type){
        try {
            setLoading(true)
            const res=await actor?.update_company_sub(sub,pay_type)
            console.log(res)
            if(res!=null && res?.Ok!=undefined){
                toast.success("Subscription Updated successfully")
                setLoading(false)
                let user={
                    ...res?.Ok,
                    user_type:"c"
                }
                dispatch(updateUser(user))
                if(user?.location?.length==0){
                    nav('/companyProfileEdit')
                }
            }else{
                setLoading(false)
                toast.error(res?.Err)
            }
        } catch (error) {
            setLoading(false)
            console.log(error)
        }
    }


  return (
    <div className='subs-company-main'>
        <div className="scm-subCont">
            {/* <p className="scm-sc-title">
                Subscribe and boost your talent search
            </p>
            <p className="scm-sc-text">
            Matcha is your partner for hiring the best talent for your projects. Whether you are looking to expand your pool of talent or trying to fill a top position urgently, we’ve got your back. Matcha aims to transform the job market by connecting the top companies with the finest talent in the industry. We have introduced flexible job packages for recruiters to help them find the right fit for vacant positions at their companies. Below, you can see the breakdown of all our premium and featured job packages, which ensure a seamless hiring experience.
            </p>
            <div className="scm-sc-hr">a</div> */}
            <div className="scm-sc-packageSec">
                <p className="scm-sc-ps-title">
                    Matcha Subscriptions for Companies
                </p>
            <div className="scm-sc-hr">a</div>

                <div className="scm-sc-ps-list">
                    <SubsCompanyCard   
                        title={packageTypes[0].title}
                        desc={packageTypes[0].desc}
                        price={packageTypes[0].price}
                        data={free}
                        setOpenLearn={setOpenLearn}
                        onClick={UpgradeSubscription}
                        popular={user?.subs?.[0]=="free"}
                    />
                    {/* <SubsCompanyCard   
                        title={packageTypes[1].title}
                        desc={packageTypes[1].desc}
                        price={packageTypes[1].price}
                        data={pro}
                        setOpenLearn={setOpenLearn}
                        onClick={()=>{
                            setPrice(packageTypes[1].price)
                            setSub("pro")
                            setOpenOptions(true)
                        }}
                    /> */}
                    <SubsCompanyCard   
                        title={packageTypes[2].title}
                        desc={packageTypes[2].desc}
                        price={packageTypes[2].price}
                        data={premium}
                        setOpenLearn={setOpenLearn}
                        onClick={()=>{
                            setPrice(packageTypes[2].price)
                            setSub("pro")
                            setOpenOptions(true)
                        }}
                        popular={user?.subs?.[0]=="pro" || user?.subs?.[0]=="prem"}
                    />
                </div>
            </div>
        </div>
        <ReactModal
                isOpen={openLearn}
                className='modal'
                ariaHideApp={false}
                style={{ 
                    overlay: { backdropFilter: 'blur(3px)' , zIndex:50, backgroundColor:'rbg(0,0,0,0%)'}, 
                }}
                >
                <SubsCompLearnMore 
                    free={free}
                    pro={pro}
                    premium={premium}
                    openModal={setOpenLearn}
                />
        </ReactModal>
        <ReactModal
                isOpen={openOptions}
                className='modal'
                ariaHideApp={false}
                style={{ 
                    overlay: { backdropFilter: 'blur(3px)' , zIndex:50, backgroundColor:'rbg(0,0,0,0%)'}, 
                }}
                >
                <PaymentOptions 
                    option={option}
                    setOption={setOption}
                    openModal={setOpenOptions}
                    openNext={setOpenPayments}
                    options={options}
                />
        </ReactModal>
        <ReactModal
                isOpen={openPayment}
                className='modal'
                ariaHideApp={false}
                style={{ 
                    overlay: { backdropFilter: 'blur(3px)' , zIndex:50, backgroundColor:'rbg(0,0,0,0%)'}, 
                }}
                >
                <PaymentModal 
                    option={option}
                    openModal={setOpenPayments}
                    price={price}
                    upgradeSub={UpgradePaidSubscription}
                    setLoading={setLoading}
                />
        </ReactModal>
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

const SubsCompanyCard = ({title,desc,price,data,setOpenLearn,onClick,popular})=>{
    return(
        <div className={popular?"scm-sc-ps-card border-blue-royal":"scm-sc-ps-card"}>
            {
                popular?
                <p className="wft-stc-sc-psc-popular">
                    Current
                </p>
                :
                <></>
            }
            <p className="scm-sc-psc-title">{title}</p>

            <p className="scm-sc-psc-price">
                {`$${price} / year`}
            </p>
            <div className="scm-sc-psc-featureCont">

                {
                    data?.map((item)=>(
                        <div className="scm-sc-psc-fc-row">
                            <div className="scm-sc-psc-fcr-feature">
                                {
                                    item?.value?
                                    <FaCircleCheck className='scm-sc-psc-fcr-featureIcon1'/>
                                    :
                                    <ImCross className='scm-sc-psc-fcr-featureIcon2'/>
                                }
                                <p className="scm-sc-psc-fcr-featureText">
                                    {item?.title}
                                </p>
                            </div>

                        </div>
                    ))
                }
            </div>
            <button className='scm-sc-psc-btn' onClick={()=>setOpenLearn(true)}>
                {`Learn More`}
            </button>
            <button className='scm-sc-psc-btn' onClick={onClick}>
                {`Continue with ${title}`}
            </button>
            
        </div>
    )

}

export default SubsCompany
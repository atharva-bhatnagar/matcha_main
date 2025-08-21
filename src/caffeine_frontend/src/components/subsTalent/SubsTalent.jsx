import React, { useEffect, useState } from 'react'
import './subsTalent.css'
import { FaCircleCheck } from "react-icons/fa6";
import { ImCross } from "react-icons/im";
import { useDispatch, useSelector } from 'react-redux';
import ReactModal from 'react-modal';
import Loader from '../reusables/loader/Loader';
import SubsTalentLearnMore from './SubsTalentLearnMore';
import toast from 'react-hot-toast';
import { updateUser } from '../../redux/user/userSlice';
import PaymentModal from './modals/PaymentModal';
import PaymentOptions from './modals/PaymentOptions';
import { AiFillDollarCircle } from "react-icons/ai";
import { CgInfinity } from "react-icons/cg";
import { SiBitcoinsv } from "react-icons/si";
import { MdOutlineCreditCard } from 'react-icons/md';
import { BiSolidGhost } from "react-icons/bi";

const packageTypes=[
    {
        title:"Free ",
        desc:"Choose this package for mild usage",
        price:0
    },
    {
        title:"Pro ",
        desc:"Choose this package for extensive benefits",
        price:1
    }
]

const free=[
    {
        value:true,
        title:"Portfolio",
        text:"1 profile with 1 portfolio"
    },
    {
        value:true,
        title:"Apply to Jobs",
        text:"Can apply to 5 jobs max per month (Free and Pro job listings only)"
    },
    {
        value:false,
        title:"Message / Reply to Companies",
        text:"Can not direct message or reply to companies messages"
    },
    {
        value:false,
        title:"Boosted Profile in Search",
        text:"No boosts"
    },
    {
        value:false,
        title:"Verified Badge",
        text:"No badge"
    },
    {
        value:false,
        title:"Access to Certification / Courses",
        text:"No access to future certification courses."
    },
    {
        value:false,
        title:"Profile Analytics",
        text:"No profile analytics"
    },
    {
        value:false,
        title:"Access PoH",
        text:"No access to Proof of Humanity verification"
    },
]

const pro=[
    {
        value:true,
        title:"Portfolio",
        text:"1 profile with unlimited portfolios"
    },
    {
        value:true,
        title:"Apply to Jobs",
        text:"Unlimited job applications"
    },
    {
        value:true,
        title:"Message / Reply to Companies",
        text:"Direct messaging with companies you’ve applied to and replies to other companies that message you first."
    },
    {
        value:true,
        title:"Boosted Profile in Search",
        text:"Profile ranks higher in search"
    },
    {
        value:true,
        title:"Verified Badge",
        text:"Verified badge displayed"
    },
    {
        value:true,
        title:"Access to Certification / Courses",
        text:"Access to future courses and certifications"
    },
    {
        value:true,
        title:"Profile Analytics",
        text:"Profile analytics (coming soon)"
    },
    {
        value:true,
        title:"Access PoH",
        text:"Optional Proof of Humanity verification (coming soon)"
    },
]

const options=[
    {
        value:'icp',
        text:"ICP",
        icon:<CgInfinity className='tpom-icon'/>
    },
    {
        value:'ckbtc',
        text:"ckBTC",
        icon:<SiBitcoinsv className='tpom-icon'/>
    },
    {
        value:'ckusdc',
        text:"ckUSDC",
        icon:<AiFillDollarCircle className='tpom-icon'/>
    },
    {
        value:'sol',
        text:"Phantom Wallet",
        icon:<BiSolidGhost className='tpom-icon'/>
    },
    
]
const SubsTalent = ({nav}) => {
    const [openLearn,setOpenLearn]=useState(false)
    const actor=useSelector(state=>state.actor.value)
    const [loading,setLoading]=useState(false)
    const dispatch=useDispatch()
    const [openOptions,setOpenOptions]=useState(false)
    const [openPayment,setOpenPayments]=useState(false)
    const [option,setOption]=useState(options[0].value)
    const [price,setPrice]=useState(0)
    const [sub,setSub]=useState("")
    const auth=useSelector(state=>state.auth.value)
    const user=useSelector(state=>state.user.value)

    async function UpgradePaidSubscription(pay_type){
        try {
            setLoading(true)
            const res=await actor?.update_talent_sub("pro",pay_type)
            console.log(res)
            if(res!=null && res?.Ok!=undefined){
                toast.success("Subscription Updated successfully")
                setLoading(false)
                let user={
                    ...res?.Ok,
                    user_type:"t"
                }
                dispatch(updateUser(user))
                if(user?.location?.length==0){
                    nav('/talentProfileEdit')
                }
            }else{
                setLoading(false)
                toast.error(res?.Err)
            }
        } catch (error) {
            setLoading(false)
            toast.error("Some error ocurred ")
            console.log(error)
        }
    }


    async function UpgradeSubscription(){
        try {
            setLoading(true)
            const res=await actor?.update_talent_sub("free",{ICP:null})
            console.log(res)
            if(res!=null && res?.Ok!=undefined){
                toast.success("Subscription Updated successfully")
                setLoading(false)
                let user={
                    ...res?.Ok,
                    user_type:"t"
                }
                dispatch(updateUser(user))
                if(user?.location?.length==0){
                    nav('/talentProfileEdit')
                }
            }else{
                setLoading(false)
                toast.error(res?.Err)
            }
        } catch (error) {
            setLoading(false)
            toast.error("Some error ocurred ")
            console.log(error)
        }
    }

    useEffect(()=>{
        if(auth?.principal==""){
            nav('/')
        }
    },[])

  return (
    <div className='subs-talent-main'>
        <div className="stm-subCont">
            {/* <p className="stm-sc-title">
                Subscribe and boost your Job search
            </p>
            <p className="stm-sc-text">
            Matcha is your partner for getting hired in the best companies. Whether you are looking to expand your pool of skills or trying to get a top position urgently, we’ve got your back. Matcha aims to transform the job market by connecting the top companies with the finest talent in the industry. We have introduced flexible job packages for recruiters to help them find the right fit for vacant positions at their companies. Below, you can see the breakdown of all our premium and featured job packages, which ensure a seamless hiring experience.
            </p>
            <div className="stm-sc-hr">a</div> */}
            <div className="stm-sc-packageSec">
                <p className="stm-sc-ps-title">
                    Matcha Subscriptions for Talent
                </p>
            <div className="stm-sc-hr">a</div>

                <div className="stm-sc-ps-list">
                    <SubsTalentCard   
                        title={packageTypes[0].title}
                        desc={packageTypes[0].desc}
                        price={packageTypes[0].price}
                        data={free}
                        setOpenLearn={setOpenLearn}
                        onClick={UpgradeSubscription}
                        popular={user?.subs?.[0]=="free"}
                    />
                    <SubsTalentCard   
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
                        popular={user?.subs?.[0]=="pro" || user?.subs?.[0]=="prem"}
                        monthly={false}
                    />
                </div>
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
        <ReactModal
                isOpen={openLearn}
                className='modal'
                ariaHideApp={false}
                style={{ 
                    overlay: { backdropFilter: 'blur(3px)' , zIndex:50, backgroundColor:'rbg(0,0,0,0%)'}, 
                }}
                >
                <SubsTalentLearnMore
                    free={free}
                    pro={pro}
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
    </div>
  )
}

const SubsTalentCard = ({title,desc,price,data,setOpenLearn,onClick,popular,monthly})=>{
    return(
        <div className={popular?"stm-sc-ps-card border-blue-royal":"stm-sc-ps-card"}>
            {
                popular?
                <p className="stm-sc-psc-popular">
                    Current
                </p>
                :
                <></>
            }
            <p className="stm-sc-psc-title">{title}</p>
            {/* <p className="stm-sc-psc-text">
                {desc}
            </p> */}
            <p className={monthly?"stm-sc-psc-price2":"stm-sc-psc-price"}>
                {`$${price} / year`}
            </p>
            {
            monthly?
            <p className="mb-4 font-bold">
              ( or $5 / month )
            </p>
            :
            <></>
          }
            <div className="stm-sc-psc-featureCont">

                {
                    data?.map((item)=>(
                        <div className="stm-sc-psc-fc-row">
                            <div className="stm-sc-psc-fcr-feature">
                                {
                                    item?.value?
                                    <FaCircleCheck className='stm-sc-psc-fcr-featureIcon1'/>
                                    :
                                    <ImCross className='stm-sc-psc-fcr-featureIcon2'/>
                                }
                                <p className="stm-sc-psc-fcr-featureText">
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
            <button className='stm-sc-psc-btn' onClick={onClick}>
                {`Continue with ${title}`}
            </button>
        </div>
    )

}

export default SubsTalent
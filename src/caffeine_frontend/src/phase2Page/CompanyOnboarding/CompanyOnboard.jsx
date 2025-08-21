import React, { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './companyOnboard.css'
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import Part2 from './part2/Part2';
import Part3 from './part3/Part3';
import Part4 from './part4/Part4';
import Part1 from './part1/Part1';
 
const CompanyOnboard = () => {
  const nav=useNavigate()
  const [phase,setPhase]=useState(1)

  return (
    <div className="talent-onboard-page">
      {
        phase==1?
        <Part1 nav={nav} setPhase={setPhase}/>
        :
        phase==2?
        <Part2 nav={nav} setPhase={setPhase}/>
        :
        phase==3?
        <Part3 nav={nav} setPhase={setPhase}/>
        :
        <Part4 nav={nav} setPhase={setPhase}/>
      }
    </div>
  )
}

export default CompanyOnboard
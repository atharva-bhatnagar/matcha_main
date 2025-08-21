import React, { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './talentOnboard.css'
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import Part1 from '../TalentOnboarding/part1/Part1';
import Part2 from './part2/Part2';
import Part3 from './part3/Part3';
import Part4 from './part4/Part4';
 
const TalentOnboard = () => {
  const nav=useNavigate()
  const [phase,setPhase]=useState(1)

  const deleteSkillTag=(index)=>{
      const dupTags=[...data.skills]
      dupTags.splice(index,1)
      setData({...data,skills:dupTags})
  }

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

export default TalentOnboard
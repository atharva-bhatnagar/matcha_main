import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  value:{
    title:"Digital Asset Operational Associate",
    company:"Quantum Leap Labs",
    location:"Canada",
    availability:"Full-time",
    work_type:"Analyst",
    salary:"4000",
    salary_period:"month",
    posted:"3 march 2025",
    applications:36,
    tags:["Team management"],
    img:"qll2.jpeg",
    status:"closed"

  },
}

export const jobSlice = createSlice({
  name: 'job',
  initialState,
  reducers: {
    updateJob: (state, action) => {
      state.value = action.payload
    },
  },
})

// Action creators are generated for each case reducer function
export const { updateJob} = jobSlice.actions

export default jobSlice.reducer
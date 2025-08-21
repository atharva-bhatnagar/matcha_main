import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  value:{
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
}

export const companySlice = createSlice({
  name: 'company',
  initialState,
  reducers: {
    updateCompany: (state, action) => {
      state.value = action.payload
    },
  },
})

// Action creators are generated for each case reducer function
export const { updateCompany} = companySlice.actions

export default companySlice.reducer
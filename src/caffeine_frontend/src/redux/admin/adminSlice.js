import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  value:{
    loggedIn:false,
    principal:""
  },
}

export const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    updateAdmin: (state, action) => {
      state.value = action.payload
    },
  },
})

// Action creators are generated for each case reducer function
export const { updateAdmin} = adminSlice.actions

export default adminSlice.reducer
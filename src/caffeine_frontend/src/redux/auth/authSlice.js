import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  value:{
    loggedIn:false,
    principal:""
  },
}

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    updateAuth: (state, action) => {
      state.value = action.payload
    },
  },
})

// Action creators are generated for each case reducer function
export const { updateAuth} = authSlice.actions

export default authSlice.reducer
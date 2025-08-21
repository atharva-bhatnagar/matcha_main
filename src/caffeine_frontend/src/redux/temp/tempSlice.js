import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  value:{
    
  },
}

export const tempSlice = createSlice({
  name: 'temp',
  initialState,
  reducers: {
    updateTemp: (state, action) => {
      state.value = action.payload
    },
  },
})

// Action creators are generated for each case reducer function
export const { updateTemp} = tempSlice.actions

export default tempSlice.reducer
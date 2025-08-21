import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  value:false,
}

export const disSlice = createSlice({
  name: 'dis',
  initialState,
  reducers: {
    updateDis: (state, action) => {
      state.value = action.payload
    },
  },
})

// Action creators are generated for each case reducer function
export const { updateDis} = disSlice.actions

export default disSlice.reducer
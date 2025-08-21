import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  value:0
}

export const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    updateChat: (state, action) => {
      state.value = action.payload
    },
  },
})

// Action creators are generated for each case reducer function
export const { updateChat} = chatSlice.actions

export default chatSlice.reducer
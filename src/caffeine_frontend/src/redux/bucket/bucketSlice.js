import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  value:{},
}

export const bucketSlice = createSlice({
  name: 'bucket',
  initialState,
  reducers: {
    updateBucket: (state, action) => {
      state.value = action.payload
    },
  },
})

// Action creators are generated for each case reducer function
export const { updateBucket} = bucketSlice.actions

export default bucketSlice.reducer
import { createSlice } from '@reduxjs/toolkit'
import { caffeine_backend } from '../../../../declarations/caffeine_backend'

const initialState = {
  value:caffeine_backend,
}

export const actorSlice = createSlice({
  name: 'actor',
  initialState,
  reducers: {
    updateActor: (state, action) => {
      state.value = action.payload
    },
  },
})

// Action creators are generated for each case reducer function
export const { updateActor} = actorSlice.actions

export default actorSlice.reducer
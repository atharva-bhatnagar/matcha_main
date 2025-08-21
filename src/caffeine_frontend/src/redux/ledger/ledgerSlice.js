import { createSlice } from '@reduxjs/toolkit'
import { ledgerDefaultICP } from '../../../../declarations/ledger/icp'
import { ledgerDefaultBTC } from '../../../../declarations/ledger/btc'
import { ledgerDefaultUSDC } from '../../../../declarations/ledger/usdc'
// import { caffeine_backend } from '../../../../declarations/caffeine_backend'

const initialState = {
  value:{
    icp_ledger:ledgerDefaultICP,
    btc_ledger:ledgerDefaultBTC,
    usdc_ledger:ledgerDefaultUSDC
  },
}

export const ledgerSlice = createSlice({
  name: 'ledger',
  initialState,
  reducers: {
    updateLedger: (state, action) => {
      state.value = action.payload
    },
  },
})

// Action creators are generated for each case reducer function
export const { updateLedger} = ledgerSlice.actions

export default ledgerSlice.reducer
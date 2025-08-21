import { configureStore } from '@reduxjs/toolkit'
import actorReducer from "./actor/actorSlice"
import authReducer from './auth/authSlice'
import userReducer from './user/userSlice'
import jobReducer from './job/jobSlice'
import companyReducer from './company/companySlice'
import tempReducer from './temp/tempSlice'
import disReducer from './disclaimer/disSlice'
import chatReducer from './chat/chatSlice'
import adminReducer from './admin/adminSlice'
import ledgerReducer from './ledger/ledgerSlice'
import bucketReducer from './bucket/bucketSlice'

export const store = configureStore({
    reducer: {
        actor: actorReducer,
        auth: authReducer,
        user:userReducer,
        job:jobReducer,
        company:companyReducer,
        temp:tempReducer,
        dis:disReducer,
        chat:chatReducer,
        admin:adminReducer,
        ledger:ledgerReducer,
        bucket:bucketReducer
    },
})

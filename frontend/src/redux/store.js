import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice"
import authReducer from "./authSlice"
import petReducer from "./petSlice"
import productReducer from "./productSlice"
import adoptionReducer from './adoptionSlice';
import orderReducer from './orderSlice'

const store = configureStore({
    reducer:{
        userData:userReducer,
        auth:authReducer,
        petData:petReducer,
        productData:productReducer,
        adoptionData: adoptionReducer,
        orderData: orderReducer,
    }
})
export default store
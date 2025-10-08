import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../slice/authSlice";
import userReducer from "../slice/userSlice";

export const store = configureStore({
    reducer: {
        auth: authReducer,
        user: userReducer,
    },
    // Enable Redux DevTools in development
    devTools: process.env.NODE_ENV !== 'production',
});

export default store;
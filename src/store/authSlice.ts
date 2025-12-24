import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface IAuthState {
    authState: boolean;
    bablu: string;
    accessToken: string | null;
    refreshToken: string | null;
}

const initialState: IAuthState = {
    authState: false,
    bablu: "",
    accessToken: null,
    refreshToken: null,
};

export const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setAuthState: (state, action: PayloadAction<boolean>) => {
            state.authState = action.payload;
        },
        setBabluName: (state, action: PayloadAction<string>) => {
            state.bablu = action.payload;
        },
        setAccessToken: (state, action: PayloadAction<string>) => {
            state.accessToken = action.payload;
        },
        setRefreshToken: (state, action: PayloadAction<string>) => {
            state.refreshToken = action.payload;
        },
    },
});

export const {
    setAuthState,
    setBabluName,
    setAccessToken,
    setRefreshToken,
} = authSlice.actions;

export const authReducer = authSlice.reducer;

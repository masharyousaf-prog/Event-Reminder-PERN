import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import api from "../api/axios"

export const register = createAsyncThunk('/auth/register', async (userData, { rejectWithValue }) => {
    try {
        const response = await api.post('/auth/register', userData)
        return response.data
    }
    catch (e) {
        return rejectWithValue(e.response?.data?.error || "Register failed")
    }
})

export const registerUser = register;

export const login = createAsyncThunk('/auth/login', async (credentials, { rejectWithValue }) => {
    try {
        const response = await api.post('/auth/login', credentials)
        localStorage.setItem('token', response.data.token)
        return response.data

    }
    catch (e) {
        return rejectWithValue(e.response?.data?.error || "login failed")

    }
})

export const loginUser = login;


const authSlice = createSlice({
    name: "auth",
    initialState: { user: null, token: localStorage.getItem('token'), loading: false, error: null },
    reducers: {
        logout: (state) => {
            state.user = null,
                state.token = null,
                localStorage.removeItem('token')
        },
        clearError: (state) => {
            state.error = null
        }
    },
    extraReducers: builder => {
        builder
            .addCase(register.pending, (state) => { state.loading = true, state.error = null })
            .addCase(register.fulfilled, (state) => { state.loading = false })
            .addCase(register.rejected, (state, action) => { state.loading = false, state.error = action.payload || "Register failed" })

            .addCase(login.pending, (state) => { state.loading = true, state.error = null })
            .addCase(login.fulfilled, (state, action) => { state.loading = false, state.user = action.payload.user, state.token = action.payload.token })
            .addCase(login.rejected, (state, action) => { state.loading = false, state.error = action.payload || "login failed" })

    }
})

export const { logout, clearError } = authSlice.actions

export default authSlice.reducer
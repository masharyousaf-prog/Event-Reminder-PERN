import {createSlice, createAsyncThunk} from "@reduxjs/toolkit"
import api from "../api/axios"

export const fetchEvent = createAsyncThunk("event/fetch", async ()=>{
    const response = await api.get('/events')
    return response.data
})

export const createEvent = createAsyncThunk("event/create", async (eventData)=>{
    const response = await api.post('/events', eventData)
    return response.data.fevent
})

export const updateEvent = createAsyncThunk("event/update", async ({id, eventData})=>{
    const response = await api.put(`/events/${id}`, eventData)
    return response.data
})
export const deleteEvent = createAsyncThunk("event/delete", async (id)=>{
    await api.delete(`/events/${id}`)
    return id
})

const eventSlice = createSlice({
    name: "events",
    initialState: {items: [], loading: false},
    reducers: {},
    extraReducers: builder =>{
        builder
        .addCase(fetchEvent.fulfilled, (state, action)=>{state.items = action.payload})
        .addCase(createEvent.fulfilled, (state, action)=>{state.items.push(action.payload)})
        .addCase(updateEvent.fulfilled, (state, action)=>{
            state.items = state.items.map(e => e.id === action.payload.id ? action.payload : e)
        })
        .addCase(deleteEvent.fulfilled, (state, action)=>{state.items = state.items.filter(e => e.id !== action.payload)})
        
    }
})

export default eventSlice.reducer
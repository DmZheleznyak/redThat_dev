import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchSearch = createAsyncThunk(
    `search/fetchSearch`,
    async (query) => {
        try {
            console.log(query, ` QUERY`)
            const response = await fetch(`https://api.reddit.com/search.json?q=${query}&limit=3`);
            const data = await response.json()
            return data.data.children.map(child => child.data)
        } catch(error) {
            return rejectWichValue(error.message)
        }
    }
)

const initialState = {
    searchResult: [],
    query: '',
    status: 'idle',
    error: null
}

const searchSlice = createSlice({
    name: 'search',
    initialState,
    reducers: {
        setQuery: (state, action) => {
            state.query = action.payload
        },
        clearResult: state => {
            state.searchResult = [],
            state.query = '',
            state.status = null
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchSearch.pending, state => {
                state.status = 'Loading...'
                state.error = null
            })
            .addCase(fetchSearch.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.searchResult = action.payload;
            })
            .addCase(fetchSearch.rejected, (state, action) => {
                state.status = 'failed'
                state.error = action.payload || 'Error unknowed'
            })
    }
}) 

export const {setQuery, clearResult} = searchSlice.actions;
export default searchSlice.reducer;
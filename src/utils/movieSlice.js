import { createSlice } from "@reduxjs/toolkit";

const moviesSlice = createSlice({
    name:"movies",
    initialState:{
        nowPlayingMovies : null,
        trailerVideos:null,
        popularMovies:null
    },
    reducers:{
        addNowPlayingMovies:(state,action) => {
           state.nowPlayingMovies = action.payload;
        },
        addTrailerVideos:(state,action) => {
          state.trailerVideos = action.payload;
        },  
        addPopularMovies:(state,action) => {
            state.popularMovies = action.payload;
        }
    }
})

export default moviesSlice.reducer;
export const {addNowPlayingMovies,addTrailerVideos,addPopularMovies} = moviesSlice.actions;
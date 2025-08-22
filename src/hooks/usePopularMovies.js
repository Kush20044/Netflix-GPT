import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { OPTIONS_API } from '../utils/constants';
import { addPopularMovies } from '../utils/movieSlice';

const usePopularMovies = () => {
 const dispatch = useDispatch();
 
 const getPopularMovies = async () => {
    const data = await fetch('https://api.themoviedb.org/3/movie/popular?&page=1', OPTIONS_API)
    const json = await data.json();
     console.log(json.results);
     dispatch(addPopularMovies(json.results));
 }
 useEffect(() => {
  getPopularMovies();
 },[])
}

export default usePopularMovies
import { useEffect } from 'react'
import { useDispatch} from 'react-redux';
import { addTrailerVideos } from '../utils/movieSlice';
import { OPTIONS_API } from '../utils/constants';

const useVideoBackground = (movieId) => {

  const dispatch = useDispatch()

  const getMovieVideo = async () => {
    const data = await fetch('https://api.themoviedb.org/3/movie/'+ movieId + '/videos?language=en-US', OPTIONS_API)

    const json = await data.json();
   // if u go to the video API in TMDB API, u ahve to enter the id of the movie, then it gonna give u the API of that particular movie
    const filterTrailer = json.results.filter((video) => video.type === "Trailer"); // from 15 list, we r filtering the list which contains the video as Trailer
    const trailer = filterTrailer.length ? filterTrailer[0] : json.results[0];  // we wrote like this because first reason is filterTrailer[0]---> because it contains (below)
                                                                      // 2 data of trailer and why we wrote json.results[0] because they may be the case , when we dont the data as trailer , they will plpay any fisrt video
    console.log(trailer);
    dispatch(addTrailerVideos(trailer));
  };
  
  useEffect(() => {
    getMovieVideo();
  },[])
}

export default useVideoBackground
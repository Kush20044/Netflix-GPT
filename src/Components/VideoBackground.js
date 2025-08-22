import { useSelector } from 'react-redux';
import useVideoBackground from '../hooks/useVideoBackground';


const VideoBackground = ({movieId }) => {
  const trailerVideo = useSelector((store) => store.movies?.trailerVideos);
  useVideoBackground(movieId);
  return (
    <div className="w-screen relative">
      <iframe
        className="w-screen aspect-video"
        src={'https://www.youtube.com/embed/'+trailerVideo?.key+'?autoplay=1&mute=1&controls=0&'}
        title="YouTube video player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
      ></iframe>
      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black"></div>
    </div>
  );
};


export default VideoBackground









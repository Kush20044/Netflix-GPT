import { Movie_URL } from "../utils/constants"
const MovieCard = ({posterPath}) => {

  return (
    <div className="w-40">
        <img src = {Movie_URL + posterPath} alt="Movie Images"/>
    </div>
  )
}

export default MovieCard
import React from 'react'
import { useSelector } from 'react-redux'
import lang from '../utils/languageConstants'
const GptSearchBar = () => {
    const langKey = useSelector((store) => store.config.lang)
  return (
    <div className="pt-[10%] flex justify-center">
        <form className=' grid grid-cols-12 bg-black w-1/2 justify-between'>
            <input type="text" placeholder={lang[langKey].GptSearchPlaceholder} className='col-span-9 p-4 m-4 bg-white'/>
            <button className="col-span-3 bg-red-700 rounded-lg mx-2 my-4" >{lang[langKey].search}</button>
        </form>
    </div>
  )
}

export default GptSearchBar
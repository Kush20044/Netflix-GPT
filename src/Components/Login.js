import React from 'react'
import Header from './Header';
import { useState } from 'react';
const Login = () => {
 
const[isSignInForm,setIsSignInForm] = useState(true); 

 const toggleSignInForm = () => {
      setIsSignInForm(!isSignInForm);
 }    
return (
    <div>   
     <div className ="absolute" >
      <Header/>
       <img src="https://assets.nflxext.com/ffe/siteui/vlv3/258d0f77-2241-4282-b613-8354a7675d1a/web/IN-en-20250721-TRIFECTA-perspective_cadc8408-df6e-4313-a05d-daa9dcac139f_medium.jpg" 
        alt = "background-image"/>
      </div>  
      <form className="absolute bg-black/70 w-3/12 p-12 my-39 mx-145  ">
        <h1 className="text-white  p-2 ml-2 font-bold ">{isSignInForm ? "Sign In" :  "Sign Up"}</h1>
        {!isSignInForm && < input type = "text" placeholder="Full Name"  className = "p-4 my-4 w-full rounded-lg bg-gray-500 opacity-100"/> }
        <input type = "text" placeholder="Email or mobile Number"  className = "p-4 my-4 w-full rounded-lg bg-gray-500"/> 
        <input type = "password" placeholder="Password"  className = "p-4 my-4 w-full rounded-lg bg-gray-500"/> 
        <button 
         className="cursor-pointer p-4 my-6 bg-red-500 text-white w-full rounded-lg"
         onClick={toggleSignInForm}
>        {isSignInForm ? "Sign In" : "Sign Up"}
        </button>

        <p className="text-white cursor-pointer" onClick={toggleSignInForm}> {isSignInForm ? "New to Netflix? Sign Up Now" : "Already registered, Sign In Now"}</p>
      </form>
    </div>
)       

}

export default Login;
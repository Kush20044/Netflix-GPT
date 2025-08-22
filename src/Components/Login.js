import Header from './Header';
import {useState, useRef} from 'react';
import {checkValidData} from '../utils/validate';
import {createUserWithEmailAndPassword, signInWithEmailAndPassword} from "firebase/auth";
import {auth} from '../utils/firebase';
import { useNavigate } from 'react-router-dom';
import { updateProfile } from 'firebase/auth';
import { useDispatch } from 'react-redux';
import { addUser,removeUser } from '../utils/userSlice';
import { BG_URL, imgURL } from '../utils/constants';
const Login = () => {
const navigate = useNavigate();
const[isSignInForm,setIsSignInForm] = useState(true);

const [errorMessage,setErrorMessage] = useState(null);
const dispatch = useDispatch();
const name = useRef(null);
const email = useRef(null);
const password = useRef(null);

const handleButtonClick = () => {
  const message = checkValidData(email.current.value,password.current.value);
  setErrorMessage(message);
  if(message) return;

  if(!isSignInForm){
createUserWithEmailAndPassword(auth, email.current.value, password.current.value)
  .then((userCredential) => {
    const user = userCredential.user;
    updateProfile(user , {
     displayName: name.current.value, 
     photoURL: imgURL,
      }).then(() => {
        const {uid,email,displayName,photoURL} = auth.currentUser;
        dispatch(
          addUser({
            uid:uid,
            email:email,
            displayName:displayName,
            photoURL:photoURL,
          })
        )
      }).catch((error) => {
        setErrorMessage(error.message);
     });

  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    setErrorMessage(errorCode + "-" + errorMessage );

  });
}
else{
  signInWithEmailAndPassword(auth, email.current.value, password.current.value)
  .then((userCredential) => { 
    const user = userCredential.user; 
    
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    setErrorMessage(errorCode + "-" + errorMessage);
  });
 }
}

 const toggleSignInForm = () => {
      setIsSignInForm(!isSignInForm);
 }
return (
    <div>   
     <div className ="absolute" >
      <Header/>
       <img src={BG_URL}
        alt = "background-image"/>
      </div>  
      <form onSubmit={(e) => {
        e.preventDefault();
      }} className="absolute bg-black/70 w-3/12 p-12 my-39 mx-145  ">
        <h1 className="text-white  p-2 ml-2 font-bold ">{isSignInForm ? "Sign In" :  "Sign Up"}</h1>
        {!isSignInForm && < input ref = {name} type = "text" placeholder="Full Name"  className = "p-4 my-4 w-full rounded-lg bg-gray-500 opacity-100"/> }
        <input ref ={email} type = "text" placeholder="Email or mobile Number"  className = "p-4 my-4 w-full rounded-lg bg-gray-500"/> 
        <input ref = {password}  type = "password" placeholder="Password"  className = "p-4 my-4 w-full rounded-lg bg-gray-500"/>   
        <p className = "text-red-500  p-2 ">{errorMessage}</p>
        <button 
         className="cursor-pointer p-4 my-6 bg-red-500 text-white w-full rounded-lg"
         onClick={handleButtonClick}
>        {isSignInForm ? "Sign In" : "Sign Up"}
        </button>

        <p className="text-white cursor-pointer" onClick={toggleSignInForm}> {isSignInForm ? "New to Netflix? Sign Up Now" : "Already registered, Sign In Now"}</p>
      </form>
    </div>
)       

}

export default Login;
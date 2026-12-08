import React, { useRef, useState } from 'react'
import Header from './Header'
import { validateEmail } from '../utils/validate'

const Login = () => {

const [isLogggedIn, setIsLoggedIn] = useState(false)

const [errorMessage, setErrorMessage] = useState(null)



const name = useRef()
const email = useRef()
const password = useRef()

const handleLogin = () => {
 const message =  validateEmail(email.current.value, password.current.value)
  setErrorMessage(message)
  console.log(errorMessage)

}

const handleToggleButton = () => {
  setIsLoggedIn(!isLogggedIn)
  console.log("clicked")
}

  console.log("Login")
  return (
    <div className=' flex flex-col items-center'>
    <Header/>
    <div>
      <img className=' ' src='./public/IN-en-20240513-popsignuptwoweeks-perspective_alpha_website_medium.JPG'/>
    </div>
    <form onSubmit={(e) => e.preventDefault()} className=' absolute flex justify-center flex-col w-[25%] p-2 mx-auto mt-30 px-10 py-10 bg-black opacity-80 text-white'>
      <h1 className='text-red-600 font-bold text-xl'>{isLogggedIn ? "Sign In" : "Sign Up"}</h1>
      {!isLogggedIn && <input  ref={name} type='text' placeholder='Name' className='  my-2 p-2 bg-gray-700 ' />
  }    <input ref={email} type='email' placeholder='email' className='  my-2  p-2 bg-gray-700 ' />
      <input ref={password} type='password' placeholder='password' className='  my-2 p-2 bg-gray-700' />
      <button onClick={() => handleLogin()} className=' bg-red-600 mt-15 px-4 py-2 rounded-lg cursor-pointer font-bold'>{isLogggedIn ? "Sign In" : "Sign Up"}</button>
      <p className=' flex justify-center items-center text-xl text-red-600 font-bold'>{errorMessage}</p>
      <p onClick={() =>handleToggleButton ()} className=' text-white cursor-pointer mt-4'>{isLogggedIn ? "Not a User? Sign Up" : "Already User Please Sing In"}</p>
    </form>
    </div>
  )
}

export default Login
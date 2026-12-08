import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {

  return (
    <div className='  from-black bg-linear-120 flex items-center justify-between w-full px-8 absolute '>
      <img className='m-2 rounded-xl w-40 bg-gray-800'  src='/Netflix_Logo_PMS (1).png' alt='Netflix logo'/>
      {/* ,<Link to="/login"><button className=' cursor-pointer px-4 py-2 m-2 rounded-xl bg-gray-800 text-red-500'>Logout</button></Link> */}
    </div>
  
  )
}

export default Header

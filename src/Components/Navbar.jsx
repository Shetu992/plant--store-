import React, { use, useState } from 'react'
import logo from '../assets/logo.jpg'
import { Link, NavLink } from "react-router-dom";
import { FaCartPlus } from 'react-icons/fa';
import {UserContext} from "../UserContext";


export default function Navbar() {
     const {user, logout} = use(UserContext);
     const [cartCount, setcartCount] = useState(0);
  return (
   
     <div className='navbar shadow-md bg-white/50 backdrop-blur-md text-green-950 fixed top-0 left-0 right-0 z-100 font-mon'>
      <div className=" text-white w-11/12 mx-auto justify-between items-center flex">
  <div className="navbar-start">
    
    <div className="avatar">
  <div className="ring-[#facc15] ring-offset-black/40 rounded-full ring-2 ring-offset-2 w-9">
    <img src={logo} className=''/>
  </div>
</div>
    <a className="pl-3 text-[35px] text-green-800 font-lobstar ">Greenify</a>
    
  </div>
  <div className="navbar-center hidden lg:flex ">
    <ul className="menu menu-horizontal px-1 text-green-800">
      <Link to="/"><li><a className='text-[16px] font-[500] font-mon'>Home</a></li></Link>
      <Link to="/about"><li><a className=' text-[16px] font-[500] font-mon'>About</a></li></Link>
      <Link to="/plants"><li><a className=' text-[16px] font-[500] font-mon'>Shop</a></li></Link>
       
    <Link to="/contuct"><li className='text-[16px] font-[500] font-mon'><a>Contact Us</a></li></Link>

    </ul>
  </div>
   <div className="navbar-end hidden lg:flex">
    <label className="flex items-center gap-2 bg-black/20 rounded-full px-3 py-2 border focus-within: border-green-800  transition duration-300">
  <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <g
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="2.5"
      fill="none"
      stroke="currentColor"
    >
      <circle cx="11" cy="11" r="8"></circle>
      <path d="m21 21-4.3-4.3"></path>
    </g>
  </svg>
  <input type="search" required placeholder="Search" className='bg-transparent outline-none text-sm text-white placeholder-white/60 w-24 md:w-40 font-mon'/>
</label>

{/* login button */}

<div className='navbar-end'>
  <div className='flex justify-center items-center gap-6'>
    <FaCartPlus className='text-green-800'/>
    {!user  && (
          <NavLink to='/login'><button className='text-green-950  font-bold  rounded-full px-2'>Login</button>
  </NavLink>
      )
    }

    {
      user && (
        <div className='dropdown dropdown-end'>
          <div tabIndex={0} className='avater cursor-pointer'>
            <div className='w-10 rounded-full bg-yellow-500 flex items-center justify-center text-green-950 font-extrabold'>
              {user.email[0].toUpperCase()}
            </div>
          </div>

          <ul className='dropdown-content bg-white p-3 shadow rounded-lg w-40 mt-2 text-green-950'>
            <li className='text-center py-2 border-b'>{user.email}</li>

            <li>
              <button
              onClick={logout}
              className='w-full text-left text-red-600 mt-2 font-bold'
              >
                Logout</button></li>
          </ul>


        </div>
      )
    }
  </div>
</div>


  </div>
  <div className="dropdown dropdown-end lg:hidden">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden text-green-800 ">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5  " fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content rounded-box z-100 mt-3 w-52 p-2 shadow text-white bg-green-900">
        <Link to="/"><li><a className='font-[700] text-[16px] font-mon'>Home</a></li></Link>
      <Link to="/about"><li><a className=' font-[700] text-[16px] font-mon'>About</a></li></Link>
      <Link to="/plants"><li><a className=' font-[700] text-[16px] font-mon'>Shop</a></li></Link>
       
       <Link to="/contuct"><li><a className='font-[700] text-[16px] font-mon'>Contact  </a></li></Link>
    
      </ul>
      {/* font-[700] text-[16px] */}
    </div>

</div>
    </div>
   
  )
}

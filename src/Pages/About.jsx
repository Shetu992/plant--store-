import React from 'react'
import logo from '../assets/logo.jpg'
import { FaFacebook, FaInstagramSquare, FaLinkedin, FaTwitter } from 'react-icons/fa'
import { TfiLayoutLineSolid } from 'react-icons/tfi'
import ab from '../assets/about1.avif'

export default function About() {
  return (
    
   <div className='font-mon'>
    <div className="navbar bg-green-950 shadow-sm text-white px-20">
  <div className="flex-1">
    <a className="btn btn-ghost text-3xl font-bold font-grif">About</a>
  </div>
  <div className="flex-none">
    
     <div className="avatar">
      <div className="ring-[#facc15] ring-offset-black/40 rounded-full ring-2 ring-offset-2 w-9">
        <img src={logo} className=''/>
      </div>
    </div>
  </div>
</div>
<div className="navbar bg-green-950 shadow-sm text-white px-20">
  <div className="flex-1">
    <a className="btn btn-ghost text-3xl font-bold font-grif">About</a>
  </div>
  <div className="flex-none">
    
     <div className="avatar">
      <div className="ring-[#facc15] ring-offset-black/40 rounded-full ring-2 ring-offset-2 w-9">
        <img src={logo} className=''/>
      </div>
    </div>
  </div>
</div>
   <div className="hero bg-white text-green-950 min-h-screen">
  <div className="hero-content flex-col lg:flex-row justify-between ">
    <img
      src={ab}
      className="max-w-sm rounded-lg shadow-2xl " 
    />
    <div className='lg:pl-30 py-10 text-center'>
      <h1 className="text-5xl font-bold text-yellow-400">About</h1>
      <h1 className="text-5xl font-bold">Add A Drop Of <span className='text-green-500'>Green</span> To Your House</h1>
      <p className="p-8">
        Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
        quasi. In deleniti eaque aut repudiandae et a id nisi.
      </p>
      <button className="btn btn-primary bg-green-950 text-white mx-auto text-xl">More</button>

      <div className='text-green-950 flex py-6 justify-center text-2xl gap-2'>
        <FaFacebook />
        <TfiLayoutLineSolid />
        <FaInstagramSquare />
        <FaTwitter />
        <FaLinkedin />
      </div>
    </div>
    
     
    
  </div>
</div>
 
   </div>
  )
}

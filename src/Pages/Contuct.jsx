import React from 'react'
import logo from '../assets/logo.jpg'
import ab from '../assets/contuct.avif'
import { FaFacebook, FaInstagramSquare } from 'react-icons/fa'
import { TfiLayoutLineSolid } from 'react-icons/tfi'

export default function Contuct() {
  return (
   <div className='font-mon'>
       <div className="navbar bg-green-950  shadow-sm text-white px-20">
     <div className="flex-1">
       <a className="btn btn-ghost text-3xl font-bold font-grif">Contuct</a>
     </div>
     <div className="flex-none">
       
        <div className="avatar">
         <div className="ring-[#facc15] ring-offset-black/40 rounded-full ring-2 ring-offset-2 w-9">
           <img src={logo} className=''/>
         </div>
       </div>
     </div>
   </div>
    <div className="navbar bg-green-950  shadow-sm text-white px-20">
     <div className="flex-1">
       <a className="btn btn-ghost text-3xl font-bold font-grif">Contuct</a>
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
        <div className="hero-content flex-col ">
    <div className="text-center lg:text-left pl-25">
      <h1 className="text-5xl font-bold text-center text-green-950">Contuct <span className='text-green-600'>Us</span></h1>
      <p className="py-6 text-green-950">
        Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
        quasi. In deleniti eaque aut repudiandae et a id nisi.
      </p>
      <footer className="footer sm:footer-horizontal bg-base-200 text-base-content p-10">
  <nav>
    <h6 className="footer-title">Services</h6>
    <a className="link link-hover">Branding</a>
    <a className="link link-hover">Design</a>
    <a className="link link-hover">Marketing</a>
    <a className="link link-hover">Advertisement</a>
  </nav>
  <nav>
    <h6 className="footer-title">Company</h6>
    <a className="link link-hover">About us</a>
    <a className="link link-hover">Contact</a>
    <a className="link link-hover">Jobs</a>
    <a className="link link-hover">Press kit</a>
  </nav>
  <nav>
    <h6 className="footer-title">Legal</h6>
    <a className="link link-hover">Terms of use</a>
    <a className="link link-hover">Privacy policy</a>
    <a className="link link-hover">Cookie policy</a>
  </nav>
  <nav>
       <nav>
    <h6 className="footer-title">Social</h6>
    <div className="grid grid-flow-col gap-4 text-green-800">
      <a>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          className="fill-current">
          <path
            d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"></path>
        </svg>
      </a>
      <a>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          className="fill-current">
          <path
            d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"></path>
        </svg>
      </a>
      <a>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          className="fill-current">
          <path
            d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"></path>
        </svg>
      </a>
    </div>
  </nav>
  <div className='pt-4 text-red-600'>
    <p>+8884626664</p>
    <p>+8984626664</p>
    <p>+8774626664</p>
  </div>
  </nav>
</footer>
    
    </div>
    {/* FAQ Section */}
<div className="bg-white text-green-950 py-16 px-10">
  <h1 className="text-4xl font-bold text-center mb-10">
    Frequently Asked <span className="text-green-600">Questions</span>
  </h1>

  <div className="space-y-4 max-w-3xl mx-auto">

    <div className="collapse collapse-plus bg-green-50">
      <input type="checkbox" />
      <div className="collapse-title text-xl font-medium">
        1. How can I contact your support team?
      </div>
      <div className="collapse-content text-green-900">
        <p>You can reach us through phone, email, or the contact form on this page.</p>
      </div>
    </div>

    <div className="collapse collapse-plus bg-green-50">
      <input type="checkbox" />
      <div className="collapse-title text-xl font-medium">
        2. What services do you provide?
      </div>
      <div className="collapse-content text-green-900">
        <p>We offer branding, marketing, design, and more professional services.</p>
      </div>
    </div>

    <div className="collapse collapse-plus bg-green-50">
      <input type="checkbox" />
      <div className="collapse-title text-xl font-medium">
        3. How long does it take to get a reply?
      </div>
      <div className="collapse-content text-green-900">
        <p>Usually we reply within 24 hours.</p>
      </div>
    </div>

    <div className="collapse collapse-plus bg-green-50">
      <input type="checkbox" />
      <div className="collapse-title text-xl font-medium">
        4. Do you provide online support?
      </div>
      <div className="collapse-content text-green-900">
        <p>Yes, we provide online support via chat, email, and call.</p>
      </div>
    </div>

  </div>
</div>

    
  </div>
       
       
        
       
     </div>
   </div>
   
    
      </div>
  )
}

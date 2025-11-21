import React from 'react'
import Home from './Layout/Home'
import { Outlet } from 'react-router'
import Navbar from './Components/Navbar'
import { Toaster } from 'react-hot-toast'

export default function Root() {
  return (
    <div>
     
     <Navbar></Navbar>
     <Toaster></Toaster>
     <Outlet></Outlet>
    </div>
  )
}

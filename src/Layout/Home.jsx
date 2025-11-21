import React from 'react'
import Navbar from '../Components/Navbar'
import Slider from '../Components/Slider'
import TreeGelary from '../Components/TreeGelary'
import { Toaster } from 'react-hot-toast'
import Footer from '../Components/Footer'
import Foot from '../Components/Foot'
import About from '../Pages/About'
import Contuct from '../Pages/Contuct'
import PlantsType from '../Pages/PlantsType'
import Shop from '../Pages/Shop'
import TreeMustGallery from '../Components/TreeMustGallery'


export default function Home() {
  return (
    <div>
       <Navbar></Navbar>
       <Slider></Slider>

       <main>
<TreeGelary ></TreeGelary>

<Toaster position='top-right'></Toaster>
<TreeMustGallery></TreeMustGallery>
<Footer></Footer>
<Foot></Foot>
       </main>

       <div>
        
        
       </div>
       
    </div>
  )
}

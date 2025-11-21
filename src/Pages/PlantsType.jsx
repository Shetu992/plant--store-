import React from 'react'
import logo from '../assets/logo.jpg'
import money from '../assets/indoor1.avif'
import snake from '../assets/Snake.webp'
import spider from '../assets/spider.avif'
import peace from '../assets/peace.jpg'
import mango from '../assets/mango.webp'
import guava from '../assets/guava.avif'
import coconut from '../assets/coconut.avif'
import jackfrouit from '../assets/jackfruit.avif'
import rose from '../assets/rose.webp'
import marigold from '../assets/marigold.jpg'
import sunflower from '../assets/sunflower.jpg'
import hibiscus from '../assets/hibiscus.jpg'
import tulsi from '../assets/tulsi.jpg'
import alo from '../assets/alo.jpg'
import neem from '../assets/NeemPlant.jpg'
import ash from '../assets/ash.jpg'

export default function PlantsType() {
  return (
    <div className=''>
      <div className="navbar bg-green-950 shadow-sm text-white px-20">
        <div className="flex-1">
          <a className="btn btn-ghost text-3xl font-bold font-grif">Shop</a>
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
          <a className="btn btn-ghost text-3xl font-bold font-grif">Shop</a>
        </div>
        <div className="flex-none">
          
           <div className="avatar">
            <div className="ring-[#facc15] ring-offset-black/40 rounded-full ring-2 ring-offset-2 w-9">
              <img src={logo} className=''/>
            </div>
          </div>
        </div>
      </div>

      <div className='w-11/12 mx-auto'>
        <div>
         <h1 className="text-3xl font-bold text-center text-green-950  py-4  lg:mx-[500px] rounded-full my-10 font-mon">Indoor Plants</h1>
         <div className='grid lg:grid-cols-4 grid-cols-1 gap-5 '>
          {/* card-1 */}
 <div className="card bg-base-100 w-full shadow-sm ">
  <figure className='h-64 w-full overflow-hidden'>
    <img
      src={money}
      alt="Shoes" className='w-full h-full object-cover'/>
  </figure>
  <div className="card-body ">
    <h2 className="card-title text-green-950 font-bold">Money Plant</h2>
    <p className='text-green-950'>Fast-growing vine that survives in low light. Helps purify indoor air.</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary bg-green-950 ">Shop Now</button>
    </div>
  </div>
</div>
  {/* card-2 */}

 <div className="card bg-base-100 w-full shadow-sm ">
  <figure className='h-64 w-full overflow-hidden'>
    <img
      src={snake}
      alt="Shoes" className='w-full h-full object-cover'/>
  </figure>
  <div className="card-body ">
    <h2 className="card-title text-green-950 font-bold">Snake Plant</h2>
    <p className='text-green-950'>Needs very little water and light. One of the best air-purifying plants.</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary bg-green-950 ">Shop Now</button>
    </div>
  </div>
</div>

           {/* card-3 */}

 <div className="card bg-base-100 w-full shadow-sm">
  <figure className='h-64 w-full overflow-hidden'>
    <img
      src={spider}
      alt="Shoes" className='w-full h-full object-cover'/>
  </figure>
  <div className="card-body ">
    <h2 className="card-title text-green-950 font-bold">Spider Plant</h2>
    <p className='text-green-950'>Produces baby plants easily. Great for cleaning indoor air.</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary bg-green-950 ">Shop Now</button>
    </div>
  </div>
</div>
            {/* card-4 */}
 <div className="card bg-base-100 w-full shadow-sm">
  <figure className='h-64 w-full overflow-hidden'>
    <img
      src={peace}
      alt="Shoes" className='w-full h-full object-cover'/>
  </figure>
  <div className="card-body ">
    <h2 className="card-title text-green-950 font-bold">Peace Lily</h2>
    <p className='text-green-950'>Blooms white flowers in low light. Removes toxins from air.</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary bg-green-950 ">Shop Now</button>
    </div>
  </div>
</div>

         </div>
        </div>
      </div>
       {/* outdoor */}
        <div className='w-11/12 mx-auto py-8'>
        <div>
         <h1 className="text-3xl font-bold text-center text-green-950  py-4  lg:mx-[500px] rounded-full my-10 font-mon">Outdoor Plants</h1>
         <div className='grid lg:grid-cols-4 grid-cols-1 gap-5 '>
          {/* card-1 */}
 <div className="card bg-base-100 w-full shadow-sm ">
  <figure className='h-64 w-full overflow-hidden'>
    <img
      src={mango}
      alt="Shoes" className='w-full h-full object-cover'/>
  </figure>
  <div className="card-body ">
    <h2 className="card-title text-green-950 font-bold">Mango Plant</h2>
    <p className='text-green-950'>Large fruit tree. Produces sweet mangoes in summer.</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary bg-green-950 ">Shop Now</button>
    </div>
  </div>
</div>
  {/* card-2 */}

 <div className="card bg-base-100 w-full shadow-sm ">
  <figure className='h-64 w-full overflow-hidden'>
    <img
      src={guava}
      alt="Shoes" className='w-full h-full object-cover'/>
  </figure>
  <div className="card-body ">
    <h2 className="card-title text-green-950 font-bold">Guava Plant</h2>
    <p className='text-green-950'>Easy-to-grow fruit tree. Nutritious fruits rich in vitamin C.</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary bg-green-950 ">Shop Now</button>
    </div>
  </div>
</div>

           {/* card-3 */}

 <div className="card bg-base-100 w-full shadow-sm">
  <figure className='h-64 w-full overflow-hidden'>
    <img
      src={coconut}
      alt="Shoes" className='w-full h-full object-cover'/>
  </figure>
  <div className="card-body ">
    <h2 className="card-title text-green-950 font-bold">Coconut Plant</h2>
    <p className='text-green-950'>Tall tree common in coastal areas. Provides coconut water and flesh.</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary bg-green-950 ">Shop Now</button>
    </div>
  </div>
</div>
            {/* card-4 */}
 <div className="card bg-base-100 w-full shadow-sm">
  <figure className='h-64 w-full overflow-hidden'>
    <img
      src={jackfrouit}
      alt="Shoes" className='w-full h-full object-cover'/>
  </figure>
  <div className="card-body ">
    <h2 className="card-title text-green-950 font-bold">Jackfruit</h2>
    <p className='text-green-950'>Produces large seasonal fruits. Big tree that gives good shade.</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary bg-green-950 ">Shop Now</button>
    </div>
  </div>
</div>

         </div>
        </div>
      </div>
            {/* flower */}
       <div className='w-11/12 mx-auto'>
        <div>
         <h1 className="text-3xl font-bold text-center text-green-950  py-4  lg:mx-[500px] rounded-full my-10 font-mon">Flowering Plants</h1>
         <div className='grid lg:grid-cols-4 grid-cols-1 gap-5 '>
          {/* card-1 */}
 <div className="card bg-base-100 w-full shadow-sm ">
  <figure className='h-64 w-full overflow-hidden'>
    <img
      src={rose}
      alt="Shoes" className='w-full h-full object-cover'/>
  </figure>
  <div className="card-body ">
    <h2 className="card-title text-green-950 font-bold">Rose Plant</h2>
    <p className='text-green-950'>Fragrant flower in many colors. Very popular in gardens.</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary bg-green-950 ">Shop Now</button>
    </div>
  </div>
</div>
  {/* card-2 */}

 <div className="card bg-base-100 w-full shadow-sm ">
  <figure className='h-64 w-full overflow-hidden'>
    <img
      src={marigold}
      alt="Shoes" className='w-full h-full object-cover'/>
  </figure>
  <div className="card-body ">
    <h2 className="card-title text-green-950 font-bold">Marigold Plant</h2>
    <p className='text-green-950'>Bright yellow/orange flowers. Easy to grow and long-lasting.</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary bg-green-950 ">Shop Now</button>
    </div>
  </div>
</div>

           {/* card-3 */}

 <div className="card bg-base-100 w-full shadow-sm">
  <figure className='h-64 w-full overflow-hidden'>
    <img
      src={sunflower}
      alt="Shoes" className='w-full h-full object-cover'/>
  </figure>
  <div className="card-body ">
    <h2 className="card-title text-green-950 font-bold">Sunflower Plant</h2>
    <p className='text-green-950'>Large yellow flower that follows the sun. Seeds are edible.</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary bg-green-950 ">Shop Now</button>
    </div>
  </div>
</div>
            {/* card-4 */}
 <div className="card bg-base-100 w-full shadow-sm">
  <figure className='h-64 w-full overflow-hidden'>
    <img
      src={hibiscus}
      alt="Shoes" className='w-full h-full object-cover'/>
  </figure>
  <div className="card-body ">
    <h2 className="card-title text-green-950 font-bold">Hibiscus</h2>
    <p className='text-green-950'>Daily blooming flower in many colors. Hardy and low-maintenance.</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary bg-green-950 ">Shop Now</button>
    </div>
  </div>
</div>

         </div>
        </div>
      </div>
         {/* medicine */}
          <div className='w-11/12 mx-auto'>
        <div>
         <h1 className="text-3xl font-bold text-center text-green-950  py-4  lg:mx-[500px] rounded-full my-10 font-mon">Medicinal Plants</h1>
         <div className='grid lg:grid-cols-4 grid-cols-1 gap-5 '>
          {/* card-1 */}
 <div className="card bg-base-100 w-full shadow-sm ">
  <figure className='h-64 w-full overflow-hidden'>
    <img
      src={tulsi}
      alt="Shoes" className='w-full h-full object-cover'/>
  </figure>
  <div className="card-body ">
    <h2 className="card-title text-green-950 font-bold">Tulsi Plant</h2>
    <p className='text-green-950'>Boosts immunity and cures cold/cough. Very aromatic and useful.</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary bg-green-950 ">Shop Now</button>
    </div>
  </div>
</div>
  {/* card-2 */}

 <div className="card bg-base-100 w-full shadow-sm ">
  <figure className='h-64 w-full overflow-hidden'>
    <img
      src={alo}
      alt="Shoes" className='w-full h-full object-cover'/>
  </figure>
  <div className="card-body ">
    <h2 className="card-title text-green-950 font-bold">Aloe Vera Plant</h2>
    <p className='text-green-950'>Good for skin, hair, and digestion. Contains cooling natural gel.</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary bg-green-950 ">Shop Now</button>
    </div>
  </div>
</div>

           {/* card-3 */}

 <div className="card bg-base-100 w-full shadow-sm">
  <figure className='h-64 w-full overflow-hidden'>
    <img
      src={neem}
      alt="Shoes" className='w-full h-full object-cover'/>
  </figure>
  <div className="card-body ">
    <h2 className="card-title text-green-950 font-bold">Neem Plant</h2>
    <p className='text-green-950'>Used for skin, hair, and infection treatment. Strong medicinal plant.</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary bg-green-950 ">Shop Now</button>
    </div>
  </div>
</div>
            {/* card-4 */}
 <div className="card bg-base-100 w-full shadow-sm">
  <figure className='h-64 w-full overflow-hidden'>
    <img
      src={ash}
      alt="Shoes" className='w-full h-full object-cover'/>
  </figure>
  <div className="card-body ">
    <h2 className="card-title text-green-950 font-bold">Ashwagandha</h2>
    <p className='text-green-950'>Reduces stress and increases strength. Popular in Ayurveda.</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary bg-green-950 ">Shop Now</button>
    </div>
  </div>
</div>

         </div>
        </div>
      </div>
      
    </div>
    
    
  )
}

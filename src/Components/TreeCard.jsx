import React, { useState } from 'react';
import { FaStarHalfAlt } from 'react-icons/fa';
import { FaEye, FaHeart } from "react-icons/fa6";

// All images import
import Snake from "../assets/Snake.webp";
import Strelitzia from "../assets/StrelitziaNicolai.jpeg";
import Aloe from "../assets/alo.avif";
import Rose from "../assets/roseplant.jpg";
import BambooPalm from "../assets/BambooPalm.jpg";
import MoneyPlant from "../assets/MoneyPlan.avif";
import Tulsi from "../assets/Tulsi.jpg";
import Jasmine from "../assets/Jasmine.avif";
import Cactus from "../assets/Cactus.webp";
import Lavender from "../assets/Lavender.avif";
import SpiderPlant from "../assets/SpiderPlant.avif";
import Adenium from "../assets/Adenium.jpg";
import Mint from "../assets/Mint.jpg";
import Fern from "../assets/Fern.jpg";
import Amla from "../assets/AmlaPlant.jpg";
import Orchid from "../assets/Orchid.avif";
import Neem from "../assets/NeemPlant.jpg";
import ZZPlant from "../assets/ZZPlant.avif";
import Rosemary from "../assets/Rosemary.jpg";
import Bonsai from "../assets/BonsaiTree.avif";

// Optional: map tree.image string to imported image
const imageMap = {
  "Snake": Snake,
  "Strelitzia": Strelitzia,
  "Aloe": Aloe,
  "Rose": Rose,
  "BambooPalm": BambooPalm,
  "MoneyPlant": MoneyPlant,
  "Tulsi": Tulsi,
  "Jasmine": Jasmine,
  "Cactus": Cactus,
  "Lavender": Lavender,
  "SpiderPlant": SpiderPlant,
  "Adenium": Adenium,
  "Mint": Mint,
  "Fern": Fern,
  "Amla": Amla,
  "Orchid": Orchid,
  "Neem": Neem,
  "ZZPlant": ZZPlant,
  "Rosemary": Rosemary,
  "Bonsai": Bonsai
};

export default function TreeCard({ tree }) {
  const [hover, setHover] = useState(false);

  // Use mapped image if available
  const imgSrc = imageMap[tree.name] || tree.image;

  return (
    <div 
      className='relative border rounded-lg overflow-hidden shadow-md transition-transform duration-300 hover:scale-105'
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {/* Image */}
      <img 
        src={imgSrc} 
        alt={tree.name} 
        className='h-60 w-full object-cover'
      />

      {/* Basic info */}
      <div className='px-4 py-2 space-y-2'>
        <div className='flex justify-between items-center'>
          <h3 className='text-green-950 font-bold text-[20px]'>{tree.name}</h3>
          <div className='flex items-center gap-2'>
            <FaEye className='text-gray-500'/>
            <FaHeart className='text-rose-800'/>
          </div>
        </div>

        <p className='text-sm text-green-950 font-semibold'>Price - {tree.price}৳</p>

        <div className='flex justify-between items-center'>
          <p className='text-sm text-white font-bold bg-green-900 rounded px-2'>{tree.size} Size</p>
          <p className='text-sm text-green-950 flex items-center gap-1 font-semibold'>
            <FaStarHalfAlt className='text-green-950'/>
            {tree.rating}
          </p>
        </div>
      </div>

      {/* Hover overlay */}
      {hover && (
        <div className='absolute top-0 left-0 w-full h-full bg-white/95 backdrop-blur-sm p-4 flex flex-col justify-center space-y-2 text-green-950 z-50'>
          <h3 className='text-lg font-bold'>{tree.name}</h3>
          <p className='text-sm'>{tree.description}</p>
          <p className='text-sm'><span className='font-semibold'>Care Level:</span> {tree.careLevel}</p>
          <p className='text-sm'><span className='font-semibold'>Light:</span> {tree.lightRequirement}</p>
          <p className='text-sm'><span className='font-semibold'>Water:</span> {tree.waterFrequency}</p>
          <p className='text-sm'><span className='font-semibold'>Stock:</span> {tree.stock}</p>
          <p className='text-sm'><span className='font-semibold'>Category:</span> {tree.category}</p>
        </div>
      )}
    </div>
  )
}

import React from 'react'

export default function CategoriesNavbar({categories, selectCategory, setSelectCategory}) {
  return (
    <div className='flex flex-wrap justify-center gap-3 md:gap-5 py-5'>
      {
        categories.map(cat => (
            <button
            key={cat}
            onClick={()=> setSelectCategory(cat)}
            className={`px-4 py-2 rounded-full font-medium transition-all duration-300 
                
              ${selectCategory === cat ? "bg-green-950 text-white" : "border-2 border-green-950 text-green-950 hover:bg-green-950 hover:text-white"}
                `}
            >{cat}</button>
        ))
      }
    </div>
  )
}

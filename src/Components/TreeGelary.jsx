import React, { useEffect, useState } from 'react'
import CategoriesNavbar from './CategoriesNavbar';
import toast from 'react-hot-toast';
import TreeCard from './TreeCard';

export default function TreeGelary() {
    const [trees, setTrees] = useState([]);
    const [loading,setLoading] = useState(true);
    const [selectCategory, setSelectCategory] = useState("All");
    const [showAll, setShowAll] = useState(false)

    useEffect(() => {
        fetch('/tree.json')
        .then(res => res.json())
        .then(data => setTrees(data))
        .catch((error)=>{
          console.log(error);
          toast.error("Failed to trees data!!!")
        })
        .finally(() => setLoading(false))
    },[])

  const categories = ["All", ...new Set(trees.map(t => t.category))]

  const filterTrees = 
  selectCategory === "All" ? trees : trees.filter(tr => tr.category === selectCategory);

  const visibleTrees = showAll ? filterTrees : filterTrees.slice(0, 8);
  return (
    <div className='w-11/12 mx-auto py-8'>
      <h1 className='text-[24px] lg:text-[30px] text-green-950 font-[700] text-center'>Select Your Type</h1>
      <CategoriesNavbar 
      categories = {categories}
      selectCategory={selectCategory}
      setSelectCategory = {setSelectCategory}
      >
      </CategoriesNavbar>
      {
        loading ? 
        (<div className='flex justify-center items-center h-64'>
          <span className="loading loading-spinner loading-xl text-green-950"></span>
        </div>)
        : filterTrees.length > 0 ? 
        (<>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 '>
          {
            visibleTrees.map(tree => (
              <TreeCard
              key={tree.id}
              tree={tree}
              ></TreeCard>
            ))
          }
        </div>

        {
          filterTrees.length > 8 && (
            <div className='flex justify-center mt-10'>
              <button className='px-6 py-2 bg-green-950 text-white font-semibold rounded-full hover:bg-green-950 transition-all duration-300'
              onClick={() => setShowAll (!showAll)}
              >{showAll ? "Show Less" : "Show More"}</button>
            </div>
          )
           
        }
        </>
        ) : (
          <p className='text-green-950 text-center'>No Trees Found</p>
        )
      }
    </div>
  )
}

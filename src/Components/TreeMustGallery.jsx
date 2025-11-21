import React, { useEffect, useState, useRef } from 'react'
import toast from 'react-hot-toast';

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';



// import required modules
import { Pagination, Autoplay } from 'swiper/modules';
import TreeCard from './TreeCard';
import { BiSolidErrorAlt } from 'react-icons/bi';

export default function TreeMustGallery() {
    const [trees, setTrees] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/tree.json")
        .then ((res) => res.json())
        .then((data) => {
            setTrees(data);
            setLoading(false);
                toast.success(`Loaded ${data.length} movies successfully!`)
        })
        .catch((err) => {
          console.error("Error loading data:", err);
          setLoading(false);
          toast.error("Failed to load data.Please try again later!")
        });
    }, []);

    const filteredTrees = trees
    .filter((tree) => tree.rating > 7)


    // .filter((tree) => tree.name.toLowerCase().includes(searchText.toLowerCase()));
  return (
    <div className='py-16 w-11/12 mx-auto'>
      {filteredTrees.length > 0 ?(
       <Swiper
  spaceBetween={30}
  pagination={{
    clickable: true,
  }}
  autoplay={{
    delay: 2000,
    disableOnInteraction: false,
  }}
  breakpoints={{
    320: {   // mobile
      slidesPerView: 1,
    },
    480: {   // small phones
      slidesPerView: 1,
    },
    640: {   // large phones / small tablets
      slidesPerView: 2,
    },
    768: {   // tablets
      slidesPerView: 3,
    },
    1024: {  // laptops
      slidesPerView: 4,
    },
  }}
  modules={[Pagination, Autoplay]}
  className="mySwiper"
>
  {filteredTrees.map((tree) => (
    <SwiperSlide key={tree.id} className="px-2">
      <TreeCard tree={tree} />
    </SwiperSlide>
  ))}
</Swiper>


      ) : (
        <p className='text-gray-400 text-center flex justify-center'>
          <BiSolidErrorAlt className='text-3xl'/>
          No Data Found
        </p>
      )}
    </div>
    
  )
}

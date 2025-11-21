import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import '../index.css';

// Import your images from assets
import slider1 from '../assets/slider8.webp';
import slider2 from '../assets/slider4.jpg';
import slider3 from '../assets/slider5.webp';
import slider4 from '../assets/slider1.jpg';
import slider5 from '../assets/slider9.jpg';

const images = [slider1, slider2, slider3, slider4, slider5];

export default function Slider() {
  return (
    <div className="carousel-container w-full overflow-hidden">
      <Swiper
        loop={true}
        spaceBetween={20}
        slidesPerView={1}
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        modules={[Pagination, Autoplay]}
        className='w-full h-[60vh] md:h-[70vh] lg:h-[90vh]'
      >
        {images.map((img, index) => (
          <SwiperSlide key={index}>
            <img src={img} alt={`Slide ${index + 1}`} className="carousel-image w-full h-full object-cover" />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

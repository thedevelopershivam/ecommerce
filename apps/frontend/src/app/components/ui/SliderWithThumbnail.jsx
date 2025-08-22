"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation, Thumbs, Zoom } from "swiper/modules";
import { useState } from "react";
import Image from "next/image";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import "swiper/css/zoom";

export default function SliderWithThumbnail({ images = [] }) {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  return (
    <div className="w-full mx-auto">
      {/* Main Slider */}
      <Swiper
        style={{
          "--swiper-navigation-color": "#fff",
          "--swiper-pagination-color": "#fff",
        }}
        spaceBetween={10}
        navigation={true}
        thumbs={{ swiper: thumbsSwiper }}
        modules={[FreeMode, Navigation, Thumbs, Zoom]}
        zoom={true} // enable zoom
        className="h-[400px] md:h-[450px]"
      >
        {images.map((img, idx) => (
          <SwiperSlide
            key={idx}
            className="flex justify-center items-center bg-gray-100 p-1"
          >
            <div className="swiper-zoom-container relative w-full h-full flex justify-center items-center">
              <Image
                src={img}
                alt={`Slide ${idx}`}
                fill
                className="object-contain"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Thumbnail Slider */}
      <Swiper
        onSwiper={setThumbsSwiper}
        spaceBetween={10}
        slidesPerView={4}
        freeMode={true}
        watchSlidesProgress={true}
        modules={[FreeMode, Navigation, Thumbs]}
        className="rounded-lg mt-2"
      >
        {images.map((img, idx) => (
          <SwiperSlide key={idx}>
            <Image
              src={img}
              alt={`Thumbnail ${idx}`}
              width={100}
              height={100}
              className="w-full h-[100px] object-cover object-center cursor-pointer transition"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

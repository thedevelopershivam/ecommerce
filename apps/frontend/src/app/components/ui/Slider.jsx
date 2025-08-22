"use client"
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Image from "next/image";

const slides = [
  { id: 1, src: "/images/banners/first.jpg", alt: "Slide 1" },
  { id: 2, src: "/images/banners/first.jpg", alt: "Slide 2" },
  { id: 3, src: "/images/banners/first.jpg", alt: "Slide 3" },
  { id: 4, src: "/images/banners/first.jpg", alt: "Slide 4" },
];

export default function Slider() {
  return (
    <div className="w-full mx-auto h-[400px]">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        navigation
        slidesPerView={1}
        spaceBetween={10}
        className="h-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative w-full h-full rounded-lg shadow-md overflow-hidden">
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                style={{ objectFit: "cover" }}
                priority={slide.id === 1}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

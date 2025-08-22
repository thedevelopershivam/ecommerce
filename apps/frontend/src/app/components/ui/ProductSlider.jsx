"use client";

import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Autoplay, Navigation, Pagination } from "swiper/modules";
import Anchor from "./Anchor";

export default function ProductSlider({ viewAllLink, products = [] }) {
  return (
    <div className="w-full relative">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation={{
          nextEl: ".swiper-button-next-custom",
          prevEl: ".swiper-button-prev-custom",
        }}
        pagination={{
          type: "fraction",
          el: "#swiper-pagination-custom",
          renderFraction: (currentClass, totalClass) =>
            `<span class="${currentClass}"></span> / <span class="${totalClass}"></span>`,
        }}
        spaceBetween={12}
        slidesPerView={1.07}
        breakpoints={{
          400: { slidesPerView: 3 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 5 },
        }}
      >
        {products.length > 0 ? (
          products.map((product) => (
            <SwiperSlide className="group" key={product.id}>
              <Link
                href={product?.link || "#"}
                className="flex flex-col items-center p-2 rounded-xl text-center transition-transform duration-300 hover:scale-95"
              >
                <Image
                  width={120}
                  height={120}
                  src={product?.image || "/placeholder.jpg"}
                  alt={product?.name || "Category"}
                  className="w-[calc(70px+5vw)] h-[calc(70px+5vw)] object-cover rounded-full transition-shadow duration-300"
                />
                <h3 className="font-semibold mt-2 text-sm md:text-base">
                  {product.name || "No Name"}
                </h3>
              </Link>
            </SwiperSlide>
          ))
        ) : (
          <SwiperSlide>
            <div className="text-center text-gray-500 p-5">
              No products available
            </div>
          </SwiperSlide>
        )}
      </Swiper>      

      {viewAllLink && (
        <section className="flex justify-end mt-3">
          <Anchor
            href={viewAllLink}
            
          >
            View All
          </Anchor>
        </section>
      )}
    </div>
  );
}

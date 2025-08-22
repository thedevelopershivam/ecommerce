"use client";

import Image from "next/image";
import Link from "next/link";
import { SwiperSlide } from "swiper/react";
import Script from "next/script";

function CategoryCard({ products = [] }) {
  // JSON-LD structured data for the category list
  const categorySchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: product?.link || "#",
      name: product?.name || "Unnamed Category",
      image: product?.image || "/placeholder.jpg",
      description: product?.count
        ? `${product.count} Products`
        : "Category listing",
    })),
  };

  return (
    <>
      {/* JSON-LD for SEO */}
      <Script
        id="category-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(categorySchema),
        }}
      />

      {products.map((product) => (
        <SwiperSlide className="group" key={product?.id}>
          <article
            itemScope
            itemType="https://schema.org/CollectionPage"
            className="flex flex-col items-center bg-white p-2 rounded-xl text-center transition-transform duration-300 hover:scale-95 shadow-sm hover:shadow-lg"
          >
            <Link
              href={product?.link || "#"}
              itemProp="url"
              className="flex flex-col items-center"
            >
              <Image
                width={100}
                height={100}
                src={product?.image || "/placeholder.jpg"}
                alt={
                  product?.name ? `${product.name} category` : "Category image"
                }
                className="w-[calc(60px+5vw)] h-[calc(60px+5vw)] object-cover rounded-full transition-shadow duration-300"
                itemProp="image"
              />
              <h3
                className="font-semibold mt-2 text-sm md:text-base"
                itemProp="name"
              >
                {product?.name || "No Name"}
              </h3>
              <p
                className="text-gray-600 text-xs md:text-sm"
                itemProp="description"
              >
                {product?.count ? `${product.count} Products` : "30 Products"}
              </p>
            </Link>
            <meta itemProp="mainEntityOfPage" content={product?.link || "#"} />
          </article>
        </SwiperSlide>
      ))}
    </>
  );
}

export default CategoryCard;

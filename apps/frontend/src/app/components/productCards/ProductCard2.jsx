"use client";

import { Heart, Share2 } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import StarRating from "../ui/StarRating";
import Link from "next/link";
import CardLabel from "../ui/CardLabel";
import Script from "next/script";

// Reusable Icon Button
function TinyCard({ Icon, type = "button", isActive = false, onClick }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`w-8 h-8 rounded-full bg-white flex justify-center items-center 
        cursor-pointer transition-colors duration-300 
        text-gray-500 hover:text-red-600 ${
          isActive ? "text-red-600" : "text-gray-500"
        }`}
    >
      <Icon
        strokeWidth={1.3}
        size={19}
        fill={isActive ? "currentColor" : "none"}
        className="transition-all duration-300"
      />
    </button>
  );
}

function ProductCard2({
  src = "/images/logo/rishikesh-cart.png",
  tag,
  title = "Sample",
  description = "Ort der mit im vaterland dich stillestehn kleinem nun...",
  price = 200,
  oldPrice = 250,
  rating = 4.5,
  reviewCount = 2356,
  link = "#",
}) {
  const [liked, setLiked] = useState(false);

  // Structured data for SEO
  const productSchema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: title,
    image: src,
    description: description,
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: price,
      availability: "https://schema.org/InStock",
      url: link,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: rating,
      reviewCount: reviewCount,
    },
  };

  return (
    <>
      {/* JSON-LD for SEO */}
      <Script
        id={`product-schema-${title.replace(/\s+/g, "-")}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productSchema),
        }}
      />

      <article
        itemScope
        itemType="https://schema.org/Product"
        className="flex flex-col gap-1 p-0 bg-white rounded-md hover:scale-95 shadow-lg hover:shadow-none border border-gray-100 group transition-transform duration-300 relative"
      >
        <div className="w-full h-[calc(130px+7vw)] object-cover overflow-hidden rounded-t-md relative border-b border-b-gray-100 bg-gray-100">
          <Image
            src={src}
            width={200}
            height={200}
            className="w-full h-full object-contain object-center p-3"
            alt={title}
            itemProp="image"
          />

          <div className="absolute opacity-20 group-hover:opacity-100 top-2 right-2 flex flex-col gap-2 transition-opacity duration-300">
            <TinyCard
              Icon={Heart}
              isActive={liked}
              onClick={() => setLiked(!liked)}
            />
            <TinyCard Icon={Share2} />
          </div>
        </div>

        <div className="absolute top-1 left-1">
          {tag && <CardLabel variant="info">{tag}</CardLabel>}
        </div>

        <div className="flex flex-col gap-3 mt-1 px-3 pb-3">
          <Link
            href={link}
            itemProp="url"
            className="first-letter:capitalize line-clamp-2 md:text-lg leading-[calc(16px+.3vw)] text-deep h-[calc(32px+.6vw)] hover:text-link font-medium"
          >
            <span itemProp="name">{title}</span>
          </Link>

          <p className="leading-5 line-clamp-3" itemProp="description">
            {description}
          </p>

          <div
            itemProp="aggregateRating"
            itemScope
            itemType="https://schema.org/AggregateRating"
          >
            <StarRating
              size={14}
              percentage={rating * 20}
              reviews={reviewCount}
            />
            <meta itemProp="ratingValue" content={rating} />
            <meta itemProp="reviewCount" content={reviewCount} />
          </div>

          <div
            className="flex gap-2 items-end"
            itemProp="offers"
            itemScope
            itemType="https://schema.org/Offer"
          >
            <span
              className="text-green-600 text-[calc(20px+.5vw)] font-medium"
              itemProp="price"
            >
              ${price}
            </span>
            <meta itemProp="priceCurrency" content="USD" />
            <del className="text-gray-400 mb-1">${oldPrice}</del>
          </div>
        </div>
      </article>
    </>
  );
}

export default ProductCard2;

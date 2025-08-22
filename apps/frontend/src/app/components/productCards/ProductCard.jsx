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

function ProductCard() {
  const [liked, setLiked] = useState(false);

  // Mock product data (this should come from props in real usage)
  const product = {
    id: "prod123",
    name: "Lorem ipsum dolor sit amet",
    description:
      "High-quality exclusive product with premium build and exceptional performance.",
    image: "/images/banners/first.jpg",
    price: 200,
    oldPrice: 250,
    currency: "USD",
    rating: 4.5,
    reviews: 2356,
    availability: "InStock",
    url: "/products/prod123",
    brand: "YourBrand",
  };

  const productSchema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: product.name,
    image: product.image,
    description: product.description,
    sku: product.id,
    brand: {
      "@type": "Brand",
      name: product.brand,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviews,
    },
    offers: {
      "@type": "Offer",
      url: product.url,
      priceCurrency: product.currency,
      price: product.price,
      priceValidUntil: "2025-12-31",
      availability: `https://schema.org/${product.availability}`,
    },
  };

  return (
    <>
      {/* JSON-LD Structured Data */}
      <Script
        id={`product-schema-${product.id}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productSchema),
        }}
      />

      {/* Product Card UI */}
      <section
        className="flex flex-col gap-1 bg-white rounded-md hover:scale-95 shadow group transition-transform duration-300 relative"
        itemScope
        itemType="https://schema.org/Product"
      >
        <div className="w-full h-[250px] md:h-[200px] object-cover overflow-hidden rounded-t-md relative bg-gray-100">
          <Image
            src={product.image}
            width={200}
            height={200}
            className="w-full h-full object-contain object-center p-2"
            alt={product.name}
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
          <CardLabel>Exclusive</CardLabel>
        </div>

        <div className="flex flex-col gap-2 p-3">
          <Link
            href={product.url}
            className="line-clamp-2 text-[calc(18px+.5vw)] leading-[calc(18px+.5vw)] text-deep h-[calc(38px+1vw)] font-medium hover:text-link"
            itemProp="name"
          >
            {product.name}
          </Link>

          <StarRating
            size={14}
            percentage={(product.rating / 5) * 100}
            reviews={product.reviews}
          />

          <div
            className="flex gap-2 items-end"
            itemProp="offers"
            itemScope
            itemType="https://schema.org/Offer"
          >
            <meta itemProp="priceCurrency" content={product.currency} />
            <span
              className="text-green-600 text-[calc(20px+.5vw)] font-[500]"
              itemProp="price"
            >
              ${product.price}
            </span>
            <del className="text-gray-400 mb-1">${product.oldPrice}</del>
          </div>
        </div>
      </section>
    </>
  );
}

export default ProductCard;

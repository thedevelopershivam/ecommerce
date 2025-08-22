"use client";

import Image from "next/image";
import Link from "next/link";

export default function BlogCategoryCard({
  category = {
    title: "Technology",
    description:
      "Explore the latest trends, news, and insights in technology, gadgets, and innovation.",
    image: "/images/banners/first.jpg",
    url: "/category/technology",
    postsCount: 42,
  },
}) {
  return (
    <Link
      href={category.url}
      className="group block bg-white rounded-xl overflow-hidden shadow hover:shadow-xl transition-shadow duration-300"
    >
      {/* Category Image */}
      <div className="relative w-full h-40">
        <Image
          src={category.image}
          alt={category.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, 300px"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
      </div>

      {/* Content */}
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
          {category.title}
        </h2>
        <p className="text-sm text-gray-600 mt-1 line-clamp-2">
          {category.description}
        </p>
        <div className="mt-3 text-xs text-gray-500">
          {category.postsCount} {category.postsCount === 1 ? "Post" : "Posts"}
        </div>
      </div>
    </Link>
  );
}

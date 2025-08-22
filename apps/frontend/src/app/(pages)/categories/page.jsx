"use client"
import { useState } from "react";
import Head from "next/head";
import Image from "next/image";
import Wrapper from "@/app/components/ui/Wrapper";
import Anchor from "@/app/components/ui/Anchor";



// Sample category data
const categories = [
  {
    id: 1,
    title: "Electronics",
    count: 120,
    image: "/images/banners/first.jpg",
  },
  {
    id: 2,
    title: "Clothing",
    count: 85,
    image: "/images/banners/first.jpg",
  },
  {
    id: 3,
    title: "Books",
    count: 200,
    image: "/images/banners/first.jpg",
  },
  {
    id: 4,
    title: "Home & Garden",
    count: 65,
    image: "/images/banners/first.jpg",
  },
  {
    id: 5,
    title: "Sports",
    count: 45,
    image: "/images/banners/first.jpg",
  },
];

export default function Page() {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("title-asc");

  // Filter and sort categories
  const filteredCategories = categories
    .filter((category) =>
      category.title.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortOrder === "title-asc") return a.title.localeCompare(b.title);
      if (sortOrder === "title-desc") return b.title.localeCompare(a.title);
      if (sortOrder === "count-asc") return a.count - b.count;
      if (sortOrder === "count-desc") return b.count - a.count;
      return 0;
    });

  return (
    <Wrapper className="min-h-screen bg-gray-100">
      <Head>
        <title>Categories</title>
        <meta name="description" content="Browse product categories" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css"
        />
      </Head>

      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Product Categories</h1>

        {/* Filters */}
        <div className="mb-8 flex justify-end flex-col sm:flex-row gap-4">
          <input
            type="text"
            placeholder="Search categories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-4 py-2 border rounded-lg"
          />
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="focus:outline-none py-2 border rounded-lg px-3"
          >
            <option value="title-asc">Title (A-Z)</option>
            <option value="title-desc">Title (Z-A)</option>
            <option value="count-asc">Count (Low to High)</option>
            <option value="count-desc">Count (High to Low)</option>
          </select>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredCategories.map((category) => (
            <div
              key={category.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="relative h-48">
                <Image
                  src={category.image}
                  alt={category.title}
                  layout="fill"
                  objectFit="cover"
                  className="w-full h-full"
                />
              </div>
              <div className="p-4">
                <h2 className="text-xl font-semibold">{category.title}</h2>
                <p className="text-gray-600">{category.count} items</p>
                <Anchor href="/category" ></Anchor>
              </div>
            </div>
          ))}
        </div>

        {filteredCategories.length === 0 && (
          <p className="text-center text-gray-500 mt-8">No categories found</p>
        )}
      </main>
    </Wrapper>
  );
}

"use client";
import { useState } from "react";
import Head from "next/head";
import Image from "next/image";
import Wrapper from "@/app/components/ui/Wrapper";
import Anchor from "@/app/components/ui/Anchor";
import BlogCard from "@/app/components/ui/BlogCard";
import BlogCategoryCard from "@/app/components/ui/BlogCatgegoryCard";

// Sample blog data (renamed to blogs)
const blogs = [
  {
    id: 1,
    blog: "Nonumy diam diam magna sed ea takimata tempor dolor gubergren.",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    image: "/images/banners/first.jpg",
    count: 12,
  },
  {
    id: 2,
    blog: "Mood in but now grace mirthful, his friends in of sins feere.",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    image: "/images/banners/first.jpg",
    count: 5,
  },
  {
    id: 3,
    blog: "E avvien quale noi degli dalla che.",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    image: "/images/banners/first.jpg",
    count: 9,
  },
  {
    id: 4,
    blog: "Komm gar der wiedersehn klingt dich gut teuren.",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    image: "/images/banners/first.jpg",
    count: 22,
  },
  {
    id: 5,
    blog: "So dahinten ergötzt stund' denkst der.",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    image: "/images/banners/first.jpg",
    count: 16,
  },
];

export default function Page() {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("title-asc");

  const filteredBlogs = blogs
    .filter((blog) =>
      blog.blog.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortOrder === "title-asc") return a.blog.localeCompare(b.blog);
      if (sortOrder === "title-desc") return b.blog.localeCompare(a.blog);
      if (sortOrder === "count-asc") return a.count - b.count;
      if (sortOrder === "count-desc") return b.count - a.count;
      return 0;
    });

  return (
    <Wrapper className="min-h-screen bg-gray-100">
      <Head>
        <title>Blogs</title>
        <meta name="description" content="Browse blogs" />
      </Head>

      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Blogs</h1>

        {/* Filters */}
        <div className="mb-8 flex justify-end flex-col sm:flex-row gap-4">
          <input
            type="text"
            placeholder="Search blogs..."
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

        {/* Blog Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {/* {filteredBlogs.map((blog) => (


            <div
              key={blog.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="relative h-48">
                <Image
                  src={blog.image}
                  alt={blog.blog}
                  layout="fill"
                  objectFit="cover"
                  className="w-full h-full"
                />
              </div>
              <div className="p-4">
                <h2 className="text-xl font-semibold">{blog.blog}</h2>
                <p className="text-gray-600">{blog.count} items</p>
                <Anchor href="/category" className="text-blue-600 underline">
                  Read More
                </Anchor>
              </div>
            </div>
          ))} */}

          <BlogCategoryCard />
        </div>

        {/* {filteredBlogs.length === 0 && (
          <p className="text-center text-gray-500 mt-8">No blogs found</p>
        )} */}
      </main>
    </Wrapper>
  );
}

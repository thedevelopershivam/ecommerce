"use client";
import React, { useState } from "react";
import Head from "next/head";
import Image from "next/image";
import Wrapper from "@/app/components/ui/Wrapper";
import Anchor from "@/app/components/ui/Anchor";
import Filter from "../products/Filter";
import CategoryFilter from "../ui/CategoryFilter";
import BlogCard from "../ui/BlogCard";

// Sample blog data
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

export default function BlogCategory({
  categoryData = "Meditation",
  category = blogs,
}) {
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
        <title>{category || categoryData || "All"} Rishikesh Cart Blogs</title>
        <meta name="description" content="Browse Rishikesh cart blogs" />
      </Head>

      <main className="container mx-auto px-4 py-8">
        {category.length === 1 && (
          <h1 className="text-3xl font-bold mb-6 first-letter:uppercase">
            {category || categoryData} Blogs
          </h1>
        )}

        <CategoryFilter inputChangeValue={(e) => setSearchTerm(e)} selectChangeValue={(e) => setSortOrder(e)} />

        {/* Blog Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredBlogs.map((blog) => (
            <BlogCard key={blog.id}/>
          ))}
        </div>

        {filteredBlogs.length === 0 && (
          <p className="text-center text-gray-500 mt-8">No blogs found</p>
        )}
      </main>
    </Wrapper>
  );
}

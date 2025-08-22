"use client";
import React, { useState } from "react";
import {
  Calendar,
  Clock,
  User,
  ThumbsUp,
  MessageSquare,
  Facebook,
  Twitter,
  Share2,
} from "lucide-react";
import ParentWrapper from "../ui/ParentWrapper";
import Wrapper from "../ui/Wrapper";
import Image from "next/image";
import Breadcrumb from "../ui/BreadCrumb";
import SocialShare from "../ui/SocialShare";
import { RCard } from "../productDetails/ReviewsCard";

export default function BlogPostSinglePage() {
  const [likes, setLikes] = useState(0);

  const blog = {
    title: "A Minimalist Approach to Blog Design in Next.js",
    cover: "/images/banners/first.jpg",
    author: "Neha Sharma",
    date: "2025-08-10",
    readTime: "5 min read",
    content: `
<p>Minimalism in design is about stripping away the unnecessary while focusing on clarity and purpose. In a blog page, this means a clean layout, readable typography, and zero clutter.</p>
<h2>Why Minimalism?</h2>
<p>It's easier on the eyes, faster to load, and highlights your writing.</p>
<h2>Key Elements</h2>
<ul>
<li>Whitespace</li>
<li>Readable fonts</li>
<li>Simple color palette</li>
</ul>
`,
  };

  return (
    <ParentWrapper className="min-h-screen bg-white  mx-auto">
      <Wrapper>
        <Breadcrumb />
      </Wrapper>

      <Wrapper className="pt-1 pb-16">
        <div className="d-flex justify-between items-center">
          <SocialShare> Share </SocialShare>
          <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-500">
            <span className="flex items-center gap-1">
              <User size={14} /> {blog.author}
            </span>
            <span className="flex items-center gap-1">
              <Calendar size={14} />
              {blog.date}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={14} /> {blog.readTime}
            </span>
          </div>
        </div>
        <Image
          src={blog.cover}
          width={800}
          height={800}
          alt={blog.title}
          className="rounded-2xl shadow-md mb-6 w-full object-cover"
        />
        <h1 className="text-4xl font-bold mb-4 leading-tight">{blog.title}</h1>

        <article
          className="prose prose-neutral max-w-none mb-8"
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />

        <div className="flex gap-3 mb-8">
          {[Facebook, Twitter, Share2].map((Icon, idx) => (
            <button
              key={idx}
              className="p-2 border rounded-full hover:bg-neutral-100 transition"
            >
              <Icon size={18} />
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => setLikes(likes + 1)}
            className="flex items-center gap-1 border rounded-full px-4 py-2 hover:bg-neutral-100 transition"
          >
            <ThumbsUp size={16} /> {likes} Likes
          </button>
          <button className="flex items-center gap-1 border rounded-full px-4 py-2 hover:bg-neutral-100 transition">
            <MessageSquare size={16} /> Comment
          </button>
        </div>
        <section className="flex flex-col gap-2">
          <RCard />
          <RCard />
          <RCard />
          <button className="self-start" type="button">  
            Load More
          </button>
        </section>
      </Wrapper>
    </ParentWrapper>
  );
}

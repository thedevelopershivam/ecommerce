"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Share2, Copy } from "lucide-react";
import { SlSocialFacebook } from "react-icons/sl";
import { CiTwitter, CiLinkedin } from "react-icons/ci";
import { PiWhatsappLogoThin } from "react-icons/pi";
import SocialShareButton from "./SocialShareButton";

const defaultPost = {
  url: "/category",
  image: "/images/banners/first.jpg",
  imageAlt: "new data",
  title: "Sample Blog Title",
  description:
    "Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto ipsa, laborum doloribus eius quis nam ab consectetur quasi ea iste officia tenetur repudiandae recusandae beatae id nesciunt quas alias molestiae.",
  author: "Admin",
  date: "2025-09-20 16:45", // Static string — avoids SSR mismatch
  readTime: "3 min",
};

export default function BlogCard({ post = defaultPost }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(post.url || "");
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <article
      itemScope
      itemType="https://schema.org/BlogPosting"
      className="bg-white rounded-xl shadow-lg relative group hover:shadow-2xl z-10 w-full max-w-md mx-auto flex flex-col"
    >
      <Link href={post.url} itemProp="mainEntityOfPage" className="block">
        <Image
          src={post.image}
          alt={post.imageAlt || `${post.title} cover image`}
          width={400}
          height={250}
          className="w-full rounded-t-xl h-48 object-cover"
          itemProp="image"
        />
      </Link>

      <div className="p-4 flex flex-col justify-between h-full">
        <header>
          <Link href={post.url} className="block" itemProp="url">
            <h2
              className="text-[calc(16px+0.5vw)] h-[calc(45px+0.5vw)] font-semibold mb-2 hover:text-blue-600 transition line-clamp-2 leading-6"
              itemProp="headline"
            >
              {post.title}
            </h2>
          </Link>
        </header>

        <p
          className="text-sm text-gray-600 mb-3 leading-5 line-clamp-3 h-[60px]"
          itemProp="description"
        >
          {post.description}
        </p>

        <footer className="flex items-center justify-between text-xs text-gray-500 mt-auto">
          <div>
            <span itemProp="author">{post.author}</span> •{" "}
            <time itemProp="datePublished" dateTime={post.date}>
              {post.date} {/* No formatting in render — safe for SSR */}
            </time>{" "}
            • {post.readTime}
          </div>

          <div className="relative group/share">
            <div
              className="p-2 rounded-full hover:bg-gray-100 transition cursor-pointer"
              aria-label="Share this post"
            >
              <Share2 className="w-4 h-4" />
            </div>

            <div className="absolute flex-col hidden right-0 bottom-full mt-2 bg-white border border-gray-200 rounded shadow-md text-sm z-10 group-hover/share:flex min-w-[150px]">
              <a
                href={`${SocialShareButton.facebook}${encodeURIComponent(
                  post.url
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100"
              >
                <SlSocialFacebook className="w-4 h-4" />
                Facebook
              </a>
              <a
                href={`${SocialShareButton.twitter}${encodeURIComponent(
                  post.url
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100"
              >
                <CiTwitter className="w-4 h-4" />
                Twitter
              </a>
              <a
                href={`${SocialShareButton.linkedin}${encodeURIComponent(
                  post.url
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100"
              >
                <CiLinkedin className="w-4 h-4" />
                LinkedIn
              </a>
              <a
                href={`${SocialShareButton.whatsapp}${encodeURIComponent(
                  post.url
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100"
              >
                <PiWhatsappLogoThin className="w-4 h-4" />
                WhatsApp
              </a>
              <button
                onClick={handleCopy}
                className="w-full text-left flex items-center gap-2 px-4 py-2 hover:bg-gray-100"
              >
                <Copy className="w-4 h-4" />
                {copied ? "Copied!" : "Copy URL"}
              </button>
            </div>
          </div>
        </footer>
      </div>

      <meta itemProp="dateModified" content={post.date} />
    </article>
  );
}

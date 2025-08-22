"use client"
import Slider from "./components/ui/Slider";
import ParentWrapper from "./components/ui/ParentWrapper";
import Wrapper from "./components/ui/Wrapper";
import { Shapes, ShoppingBag, Rss } from "lucide-react";
import ProductSlider from "./components/ui/ProductSlider";
import ProductCard from "./components/productCards/ProductCard";
import Anchor from "./components/ui/Anchor";
import Banner from "./components/ui/Banner";
import BlogCard from "./components/ui/BlogCard";
import { CiDiscount1 } from "react-icons/ci";



export default function Home() {

  // Example blog posts array (replace with API or DB)
  const blogPosts = [
    {
      title: "10 Tips to Boost Your Next.js Performance",
      description:
        "Learn the most effective ways to optimize your Next.js apps for speed, SEO, and scalability.",
      url: "/blog/nextjs-performance-tips",
      image: "/images/banners/first.jpg",
      author: "Mr Billionaire",
      date: "Aug 5, 2025",
      readTime: "3 min",
    },
    {
      title: "Understanding React Server Components",
      description:
        "A deep dive into React Server Components and how they change the way we build web apps.",
      url: "/blog/react-server-components",
      image: "/images/banners/second.jpg",
      author: "Jane Developer",
      date: "Aug 8, 2025",
      readTime: "5 min",
    },
    {
      title: "SEO in 2025: The Definitive Guide",
      description:
        "Everything you need to know about SEO best practices for the modern web in 2025.",
      url: "/blog/seo-2025-guide",
      image: "/images/banners/first.jpg",
      author: "SEO Guru",
      date: "Aug 9, 2025",
      readTime: "8 min",
    },
  ];

  const products = [
    { id: 1, name: "Product 1", image: "/images/banners/first.jpg" },
    { id: 2, name: "Product 2", image: "/images/banners/second.jpg" },
    { id: 3, name: "Product 3", image: "/images/banners/first.jpg" },
    { id: 4, name: "Product 4", image: "/images/banners/second.jpg" },
    { id: 5, name: "Product 5", image: "/images/banners/first.jpg" },
  ];


  return (
    <ParentWrapper>
      {/* Debug: Show API data */}
      

      {/* Slider */}
      <Wrapper>
        <Slider />
      </Wrapper>

      {/* Categories */}
      <Wrapper className="relative" Icon={Shapes} title="Categories">
        <div className="absolute top-8 right-2 z-10 bg-white/80 backdrop-blur-sm px-2 py-0.5 rounded-md shadow md:shadow-none text-sm font-medium text-gray-700">
          <div id="swiper-pagination-custom"></div>
        </div>
        <ProductSlider viewAllLink="/categories" products={products} />
      </Wrapper>

      {/* Products */}
      <Wrapper className="bg-secondary/10" Icon={ShoppingBag} title="Products">
        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-5">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <Anchor href="#" className="flex justify-end mt-2">
          View All
        </Anchor>
      </Wrapper>

      {/* Discounted Products */}
      <Wrapper
        className="bg-primary/10"
        Icon={CiDiscount1}
        title="Discounted Products"
      >
        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-5">
          {products.map((product) => (
            <ProductCard key={`discount-${product.id}`} product={product} />
          ))}
        </div>
        <Anchor href="#" className="flex justify-end mt-2">
          View All
        </Anchor>
      </Wrapper>

      {/* Banner */}
      <Wrapper>
        <Banner src="/images/banners/second.jpg" />
      </Wrapper>

      {/* Blogs */}
      <Wrapper className="h-full mb-20" Icon={Rss} title="Latest Blogs">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {blogPosts.map((post, index) => (
            <article
              key={index}
              itemScope
              itemType="https://schema.org/BlogPosting"
            >
              <BlogCard post={post} />
            </article>
          ))}
        </div>
      </Wrapper>
    </ParentWrapper>
  );
}

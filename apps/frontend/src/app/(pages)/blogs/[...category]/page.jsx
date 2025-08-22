"use client";

import * as React from "react";
import ProductDetails from "@/app/components/pages/ProductDetails";
import ProductPages from "@/app/components/pages/ProductPages";
import { usePathname } from "next/navigation";
import BlogCategory from "@/app/components/blog/BlogCategory";
import BlogDetails from "@/app/components/blog/BlogDetails";


export default function Page({ params }) {
  const { category = [] } = React.use(params); // ✅ unwrap params Promise
  const pathName = usePathname();
  
  const categoryData = category[0] || null;
  const maybeProductId = category[1];
  const isProductId =
    maybeProductId && Number.isInteger(Number(maybeProductId));

  if (category.length === 1 && categoryData) {
    return <BlogCategory categoryData={categoryData} />;
  }

  if (category.length >= 2 && isProductId) {
    return <BlogDetails pathName={pathName} productId={maybeProductId} />;
  }

  return <span>Not Found</span>;
}

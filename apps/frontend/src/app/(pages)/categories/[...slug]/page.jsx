"use client";

import * as React from "react";
import ProductDetails from "@/app/components/pages/ProductDetails";
import ProductPages from "@/app/components/pages/ProductPages";
import { usePathname } from "next/navigation";

export default function Page({ params }) {
  const { slug = [] } = React.use(params); // ✅ unwrap params Promise
  const pathName = usePathname();
  
  const category = slug[0] || null;
  const maybeProductId = slug[1];
  const isProductId =
    maybeProductId && Number.isInteger(Number(maybeProductId));

  if (slug.length === 1 && category) {
    return <ProductPages category={category} />;
  }

  if (slug.length >= 2 && isProductId) {
    return <ProductDetails pathName={pathName} productId={maybeProductId} />;
  }

  return <span>Not Found</span>;
}

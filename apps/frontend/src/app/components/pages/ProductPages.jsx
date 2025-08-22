import ProductCard2 from "@/app/components/productCards/ProductCard2";
import Filter from "@/app/components/products/Filter";
import { Search } from "lucide-react";
import React from "react";
import Breadcrumb from "../ui/BreadCrumb";

function ProductPages() {

  return (

    <main className="flex flex-col md:flex-row w-full h-auto gap-6 px-5 ph mt-5">
      <Filter />

      <section className="flex flex-col w-full md:max-w-[calc(100%-(150px+13vw))] gap-5">
        <Breadcrumb/>
        <div className="grid  xs:grid-cols-2 lg:grid-cols-3 gap-5 ">
          <ProductCard2 src="/images/banners/first.jpg" />
          <ProductCard2 />
          <ProductCard2 />
          <ProductCard2 />
          <ProductCard2 />
          <ProductCard2 />
          <ProductCard2 />
          <ProductCard2 />
          <ProductCard2 />
          <ProductCard2 />
          <ProductCard2 />
          <ProductCard2 />
        </div>
      </section>
    </main>
  );
}

export default ProductPages;

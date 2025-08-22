import ProductCard from "@/app/components/productCards/ProductCard";
import ParentWrapper from "@/app/components/ui/ParentWrapper";
import Wrapper from "@/app/components/ui/Wrapper";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const WishlistCard = ({href= "#"}) => {
  return (
    <Link
      href={href}
      className="flex flex-col shadow-xl rounded-lg hover:shadow-none"
    >
      <div className="h-[calc(150px+5vw)] bg-gray-100 w-full flex justify-center items-center rounded-t-lg overflow-hidden">
        <Image
          src="/images/logo/rishikesh-cart.png"
          width={200}
          height={200}
          className=" max-h-[calc(150px+5vw)] object-contain w-auto h-auto p-2"
          alt="Rishikesh cart"
        />
      </div>
      <section className="flex flex-col p-4">
        <h3 className="font-medium line-clamp-2 text-[calc(18px+0.3vw)] leading-6">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut, impedit,
          repellat quae deleniti explicabo, ea ex nihil vitae voluptatum quo sed
          quis minima inventore enim doloremque nobis! Ut, molestias nulla.
        </h3>
        <div className="flex gap-2 items-center">
          <p className="font-medium text-success text-[calc(20px+0.5vw)]">
            $250.00
          </p>
          <del className="text-gray-400"> $400 </del>
        </div>
      </section>
    </Link>
  );
};

function page() {
  return (
    <ParentWrapper>
      <Wrapper
        className={
          "grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        }
      >
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
      </Wrapper>
    </ParentWrapper>
  );
}

export default page;

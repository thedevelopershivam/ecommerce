"use state";
import SliderWithThumbnail from "../ui/SliderWithThumbnail";
import ParentWrapper from "../ui/ParentWrapper";
import Wrapper from "../ui/Wrapper";

import { DollarSign, ShoppingCart } from "lucide-react";
import StarRating from "../ui/StarRating";
import FormattedNumber from "../ui/FormattedNumber";
import OutlineText from "../ui/OutlineText";
import Breadcrumb from "../ui/BreadCrumb";
import Button from "../ui/Button";
import StickyButtons from "../ui/StickyButtons";
import SocialShare from "../ui/SocialShare";
import ReviewsCard from "../productDetails/ReviewsCard";
import { useState } from "react";
import Image from "next/image";
import SuggestedProducts from "../productDetails/SuggestedProducts";

function ProductDetails({ pathName }) {
  const [tabData, setTabData] = useState("details");

  const images = [
    "/images/banners/first.jpg",
    "/images/banners/second.jpg",
    "/images/banners/first.jpg",
    "/images/banners/second.jpg",
  ];
  return (
    <ParentWrapper className="md:gap-20 gap-10">
      <Wrapper className="grid grid-cols-1 md:grid-cols-2 mt-5 md:mt-0 gap-10 border-b-[1px] border-b-gray-100 ">
        <Breadcrumb className="absolute top-2 md:top-4 left-2 md:left-[51%] md:max-w-[45%]" />

        <SliderWithThumbnail images={images} />

        <section className="flex flex-col">
          <div className="flex flex-col mt-6 gap-4 md:gap-6">
            <h1 className="leading-8 text-[calc(23px+.7vw)] font-medium">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem nulla
              adipisci error dicta aperiam odit omnis iure.
            </h1>
            <div className="flex flex-col gap-4 md:gap-6">
              <div className="flex flex-wrap gap-3">
                <OutlineText>Statues</OutlineText>
                <OutlineText>Lord Krishna Statues</OutlineText>
              </div>
              <span className="text-success font-semibold text-lg">
                Special Price
              </span>

              <div className="flex flex-wrap items-center leading-10 gap-3">
                <h2 className="text-[calc(25px+0.5vw)] flex items-center font-medium text-black">
                  <DollarSign />
                  <FormattedNumber value={2199.99} />
                </h2>

                <del className="text-gray-400 text-lg"> 250.00 </del>

                <span className="text-success font-semibold text-lg">
                  20% off
                </span>
              </div>

              <StarRating percentage={80} reviews={"4936 reviews"} />

              {/* <SocialShare /> */}

              <div className="flex flex-col md:flex-col lg:flex-row mt-4 md:mt-6 gap-4 md:gap-6">
                <Button type="button" className="bg-deep text-white w-full">
                  Buy Now
                </Button>
                <Button
                  icon={<ShoppingCart strokeWidth={1.3} fill="orange" />}
                  type="button"
                  className="w-full bg-white text-deep border border-deep"
                >
                  Add To Cart
                </Button>
              </div>
            </div>
          </div>
        </section>
      </Wrapper>

      <Wrapper className="flex flex-col gap-8 sm:gap-5 border-b border-b-gray-200">
        <StickyButtons onClick={(e) => setTabData(e)} />

        {tabData === "details" ? (
          <div className="productDetails">
            <h1> Product Details </h1>
          </div>
        ) : tabData === "reviews" ? (
          <div className="reviews">
            <ReviewsCard />
          </div>
        ) : tabData === "shipping" ? (
          <span> Shipping </span>
        ) : (
          ""
        )}
      </Wrapper>

{/* promotional banners */}
      <div className="w-full py-5 bg-secondary/10">
        <Image
          src="/images/banners/rishikesh-cart.png"
          width={1260}
          height={450}
          className="w-full max-h-[450px] h-full "
          alt="Rishikesh cart offer"
        />
      </div>

      <SuggestedProducts/>

      

    </ParentWrapper>
  );
}

export default ProductDetails;

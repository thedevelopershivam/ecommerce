import React from "react";
import StarRating from "../ui/StarRating";

export function RCard({ imgSrc }) {
  return (
    <div className="p-5 flex flex-col gap-3 bg-deep/10 rounded-lg shadow max-w-[800px]">
      <section className="flex items-center gap-2">
        {imgSrc ? (
          <Image
            src={imgSrc}
            className="rounded-full"
            width={50}
            height={50}
            alt="username"
          />
        ) : (
          <span className="w-[50px] h-[50px] rounded-full flex justify-center items-center bg-secondary capitalize text-light shadow text-[30px] font-medium">
            C
          </span>
        )}

        <div className="flex flex-col my-auto">
          <span className="leading-3"> Shivam Mittal </span>
          <span className="text-sm"> Rishikesh </span>
        </div>
      </section>

      <section className="flex flex-col">
        <StarRating percentage={70} />
      </section>

      <p className="leading-6">
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sequi
        consequatur minima omnis, mollitia similique nobis neque ad, voluptatum
        eligendi rem molestias illum nemo labore architecto distinctio cumque
        velit laboriosam quaerat!
      </p>
    </div>
  );
}

function ReviewsCard() {
  return (
    <> <RCard /> </>
  );
}

export default ReviewsCard;

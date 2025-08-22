"use client";

import { Star } from "lucide-react";

const StarRating = ({ percentage = 0, totalStars = 5, size = 20, reviews }) => {
  const fullStars = Math.floor((percentage / 100) * totalStars);
  const partialFill = ((percentage / 100) * totalStars) % 1;

  return (
    <div className="flex flex-wrap items-center gap-1">
      {Array.from({ length: totalStars }).map((_, index) => {
        if (index < fullStars) {
          return (
            <Star
              key={index}
              style={{ width: size, height: size }}
              className="text-yellow-500 fill-yellow-500"
            />
          );
        } else if (index === fullStars && partialFill > 0) {
          return (
            <div
              key={index}
              className="relative"
              style={{ width: size, height: size }}
            >
              <Star
                style={{ width: size, height: size }}
                className="text-yellow-500 fill-none absolute"
              />
              <div
                className="absolute top-0 left-0 h-full overflow-hidden"
                style={{ width: `${partialFill * 100}%` }}
              >
                <Star
                  style={{ width: size, height: size }}
                  className="text-yellow-500 fill-yellow-500"
                />
              </div>
            </div>
          );
        } else {
          return (
            <Star
              key={index}
              style={{ width: size, height: size }}
              className="text-gray-300 fill-none"
            />
          );
        }
      })}

      <span className="text-sm text-gray-500"> {reviews} </span>
    </div>
  );
};

export default StarRating;

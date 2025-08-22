"use client"
import { useState } from "react";


// Reusable Icon Button
function TinyCard({ Icon, type = "button", isActive = false }) {
    const [btnActive, setBtnActive] = useState(isActive);
  return (
    <button
      type={type}
      title=""
      onClick={onClick}
      className={`w-8 h-8 rounded-full bg-white flex justify-center items-center 
        cursor-pointer transition-colors duration-300 
        text-gray-500 hover:text-red-600 ${
          btnActive ? "text-red-600" : "text-gray-500"
        }`}
    >
      <Icon
        size={19}
        fill={isActive ? "currentColor" : "none"}
        className="transition-all duration-300"
      />
    </button>
  );
}


export default TinyCard;
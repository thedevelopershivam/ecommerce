import React from 'react'

function CardLabel({variant = "info", children }) {
    const variants = {
      success: "bg-green-600 text-white",
      danger: "bg-red-600 text-white",
      info: "bg-blue-600 text-white"
    };


  return <div className={`px-2.5 py-0 text-sm rounded-md shadow opacity-90 ${variants[variant]}`}>
    {children}
  </div>;
}

export default CardLabel
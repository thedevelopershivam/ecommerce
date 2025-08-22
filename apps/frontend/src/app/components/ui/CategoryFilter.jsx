"use client";
import { useState } from "react";

function CategoryFilter({ inputChangeValue, selectChangeValue }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("title-asc");

  const handleInputChange = (value) => {
    setSearchTerm(value);
    inputChangeValue(value); // send value to parent
  };

  const handleSelectChange = (value) => {
    setSortOrder(value);
    selectChangeValue(value); // send value to parent
  };

  return (
    <div className="mb-8 flex justify-end flex-col sm:flex-row gap-4">
      <input
        type="text"
        placeholder="Search blogs..."
        value={searchTerm}
        onChange={(e) => handleInputChange(e.target.value)}
        className="px-4 py-2 border rounded-lg w-full sm:w-auto"
      />
      <select
        value={sortOrder}
        onChange={(e) => handleSelectChange(e.target.value)}
        className="focus:outline-none py-2 border rounded-lg px-3 w-full sm:w-auto"
      >
        <option value="title-asc">Title (A-Z)</option>
        <option value="title-desc">Title (Z-A)</option>
        <option value="count-asc">Count (Low to High)</option>
        <option value="count-desc">Count (High to Low)</option>
      </select>
    </div>
  );
}

export default CategoryFilter;

"use client";
import React, { useState } from "react";
import Input from "../ui/Input";
import Button from "../ui/Button";
import { CircleX, Search } from "lucide-react";

// Reusable checkbox component
function CheckName({ onChange, title, checked }) {
  const id = `checkbox-${title.replace(/\s+/g, "-").toLowerCase()}`;
  return (
    <label htmlFor={id} className="flex items-center gap-3 cursor-pointer">
      <input
        id={id}
        type="checkbox"
        className="accent-deep min-w-4 min-h-4 border-2 border-gray-400 rounded"
        onChange={onChange}
        checked={checked}
      />
      <span className="font-light text-wrap leading-4">{title}</span>
    </label>
  );
}

// Reusable radio component
function RadioName({ onChange, title, selected }) {
  const id = `radio-${title.replace(/\s+/g, "-").toLowerCase()}`;
  return (
    <label htmlFor={id} className="flex items-center gap-3 cursor-pointer">
      <input
        id={id}
        type="radio"
        name="sort"
        value={title}
        className="accent-yellow-700 w-5 h-5 border-2 border-gray-400 rounded-full"
        onChange={onChange}
        checked={selected === title}
      />
      <span className="font-light text-wrap">{title}</span>
    </label>
  );
}

// Main Filter Component
function Filter() {
  const [sort, setSort] = useState("Newest");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [showSlide, setShowSlide] = useState("left-[-110%]");

  const categories = [
    "Krishna Statue",
    "Raddey Krishna Statue",
    "Ram Statues",
    "Shiv Statue",
    "Hanuman Idol",
    "Durga Idol",
    "Maa Laxmi Idol",
    "Maa Kali Idol",
    "Vishnu Idol",
  ];

  const handleCategoryChange = (title) => {
    setSelectedCategories((prev) =>
      prev.includes(title)
        ? prev.filter((cat) => cat !== title)
        : [...prev, title]
    );
  };

  const handleSubmit = () => {
    console.log("Filters:", {
      sort,
      selectedCategories,
      priceRange: [minPrice, maxPrice],
    });
  };

  return (
    <div className="flex justify-end">
      <button
        type="button"
        className="flex md:hidden self-end items-center gap-2 border border-gray-300 p-2 rounded-md max-w-[100px] px-3 cursor-pointer"
        onClick={() => setShowSlide("left-0")}
      >
        <Search strokeDasharray={1} />
        Filters
      </button>

      <div
        className={`w-screen h-screen bg-white/30 backdrop-blur-sm   md:w-auto md:h-auto md:static md:flex fixed top-0 duration-300 z-50 ${showSlide}` }
        onClick={(e)=> {
           const isInsideCard = e.target.closest("#here");
           if (!isInsideCard) {
             setShowSlide("left-[-110%]");
           }
        }}
      >
        <section id="here" className="flex w-full h-screen md:h-auto md:max-w-[calc(150px+13vw)] max-w-[70%] border border-gray-100 bg-white md:shadow shadow-xl flex-col pb-[60px] md:pb-0 md:self-start overflow-y-auto">
          <div className="flex justify-between items-center p-3 border-b border-gray-100">
            <h3 className="text-xl font-medium">Filters</h3>
            <span
              className="md:hidden block p-2 cursor-pointer hover:text-info"
              title="Cancel"
              onClick={() => setShowSlide("left-[-110%]")}
            >
              <CircleX strokeWidth={1.3} />
            </span>
          </div>

          {/* Sort Section */}
          <section className="border-b border-gray-100 flex flex-col gap-5 py-6">
            <h3 className="text-xl font-medium px-3">Sort By</h3>
            <div className="flex flex-col gap-3 px-5">
              {["Newest", "Low to high", "High to low", "Top Rated"].map(
                (option) => (
                  <RadioName
                    key={option}
                    title={option}
                    onChange={() => setSort(option)}
                    selected={sort}
                  />
                )
              )}
            </div>
          </section>

          {/* Category Section */}
          <section className="border-b border-gray-100 flex flex-col gap-5 py-6">
            <h3 className="text-xl font-medium px-3">Categories</h3>
            <div className="flex flex-col gap-5 px-5 pb-5 md:h-[200px] md:overflow-y-auto">
              {categories.map((cat) => (
                <CheckName
                  key={cat}
                  title={cat}
                  onChange={() => handleCategoryChange(cat)}
                  checked={selectedCategories.includes(cat)}
                />
              ))}
            </div>
          </section>

          {/* Price Filter */}
          <div className="flex flex-col gap-3 px-5 py-6">
            <div className="flex gap-2">
              <Input
                className="py-2 px-1"
                type="number"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
              />
              <Input
                className="py-2 px-1"
                type="number"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
              />
            </div>
            <Button
              className="py-1 px-2 text-sm"
              type="button"
              onClick={handleSubmit}
            >
              Apply Filters
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Filter;

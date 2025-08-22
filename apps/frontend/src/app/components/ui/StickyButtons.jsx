"use client";
import Anchor from "./Anchor";
import Button from "./Button";

function ButtonTag({ children, className, onClick }) {
  return (
    <Button
      type="button"
      className={`shadow-lg py-2 text-lg rounded-md px-4 hover:shadow-none cursor-pointer duration-300 hover:scale-95 z-10 flex gap-1 justify-center items-center ${className}`}
      onClick={onClick}
    >
      {children}
    </Button>
  );
}

function StickyButtons({onClick}) {

  // Function to set query
  // const setQuery = (key, value) => {
  //   const params = new URLSearchParams(searchParams.toString());
  //   params.set(key, value);
  //   router.push(`${pathname}?${params.toString()}`);
  // };

  return (
    <div className="w-full inline-flex flex-wrap justify-start gap-4">
      <ButtonTag
        className="bg-deep text-white"
        onClick={() => onClick("details")}
      >
        Details
      </ButtonTag>

      <ButtonTag
        className="border border-primary text-primary"
        onClick={() => onClick("reviews")}
      >
        Reviews
      </ButtonTag>

      <ButtonTag
        className="border border-primary text-primary"
        onClick={() => onClick("shipping")}
      >
        Shipping & return
      </ButtonTag>
    </div>
  );
}

export default StickyButtons;

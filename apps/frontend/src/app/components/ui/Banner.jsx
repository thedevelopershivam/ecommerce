import Image from "next/image";
import Link from "next/link";

function Banner({
  href = "void:0",
  src = "/images/banners/first.jpg",
  caption = "Rishikesh Cart",
}) {
  return (
    <Link
      href={href}
      className="w-full rounded-md relative"
    >
      <Image
        src={src}
        height={400}
        width={500}
        alt={`${caption}`}
        className="w-full h-full object-contain"
      />

      {caption && (
        <span className="absolute bottom-2 left-0 font-semibold text-white text-[calc(20px+1vw)] px-4 leading-[30px] text-tight">
          {caption}
        </span>
      )}
    </Link>
  );
}

export default Banner;

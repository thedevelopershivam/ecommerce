import Image from "next/image";
import Link from "next/link";


function Logo({imgClassName = "w-full object-cover max-h-[calc(55px+1vw)]",  className= "max-h-[calc(55px+1vw)] object-contain" }) {
  return (
    <Link href="/" className={className}>
      <Image
        src="/images/logo/rishikesh-cart.png"
        width={100}
        height={60}
        alt="rishikesh cart"
        className={imgClassName}
      />
    </Link>
  );
}

export default Logo
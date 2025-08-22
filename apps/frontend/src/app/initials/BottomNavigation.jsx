
import { House, LayoutDashboard, ShoppingCart, Package, Menu } from "lucide-react";
import Link from "next/link";
import React from "react";



function NavTab({ Icon, title, href="#" }) {
  return (
    <Link href={href} className="flex flex-col justify-center items-center leading-5 text-sm">
      <span> {<Icon strokeWidth={1.3} size={20} />} </span>
      <span className="hidden xs:block"> {title} </span>
    </Link>
  );
}


function BottomNavigation() {
  return (
    <nav className="w-full md:hidden flex justify-between fixed bottom-0 left-0 h-[60px] ph bg-primary text-white z-[80]">
      <NavTab title="Home" Icon={House} />
      <NavTab title="Category" Icon={LayoutDashboard} />
      <NavTab title="Cart" Icon={ShoppingCart} />
      <NavTab title="Orders" Icon={Package} />
      <NavTab title="Menu" Icon={Menu} />
    </nav>
  );
}

export default BottomNavigation;

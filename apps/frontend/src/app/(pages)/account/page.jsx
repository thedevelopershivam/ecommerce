"use client";

import AccountSetting from "@/app/components/profile/AccountSetting";
import AddressSetting from "@/app/components/profile/AddressSetting";
import Order from "@/app/components/profile/Order";
import ReturnCard from "@/app/components/profile/ReturnCard";
import Anchor from "@/app/components/ui/Anchor";
import ParentWrapper from "@/app/components/ui/ParentWrapper";
import Wrapper from "@/app/components/ui/Wrapper";
import { MapPinHouse, UserRoundPen } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { CiShoppingBasket } from "react-icons/ci";
import { TbTruckReturn, TbLockPassword } from "react-icons/tb";

export default function Page() {
  const params = useSearchParams();
  const paramData = params.get("type");

  console.log("Selected Type:", paramData);

  const menuItems = [
    {
      label: "Account Setting",
      icon: <UserRoundPen className="w-[20px] h-[20px] md:w-[25px] h:[25px]" strokeWidth={1.5} />,
      href: "?type=account",
    },
    {
      label: "Address",
      icon: <MapPinHouse className="w-[20px] h-[20px] md:w-[25px] h:[25px]" strokeWidth={1.5} />,
      href: "?type=address",
    },
    {
      label: "Orders",
      icon: (
        <CiShoppingBasket className="w-[20px] h-[20px] md:w-[25px] h:[25px]" strokeWidth={0.4} />
      ),
      href: "?type=orders",
    },
    {
      label: "Return",
      icon: (
        <TbTruckReturn className="w-[20px] h-[20px] md:w-[25px] h:[25px]" strokeWidth={1.5} />
      ),
      href: "?type=return",
    },
    {
      label: "Change Password",
      icon: (
        <TbLockPassword className="w-[20px] h-[20px] md:w-[25px] h:[25px]" strokeWidth={1.5} />
      ),
      href: "?type=password",
    },
  ];

  return (
    <ParentWrapper>
      <Wrapper className="flex flex-col md:flex-row gap-5 mt-7 bg-white">
        {/* Sidebar */}
        <div className="flex flex-row md:flex-col gap-5 md:w-[calc(170px+10vw)]  bg-white md:bg-primary/10 border border-gray-300  md:max-h-[300px] rounded-md px-6 py-2 md:py-6 shadow-lg sticky top-2 whitespace-nowrap overflow-x-auto scroll-mb-11 z-10">
          {menuItems.map((item, idx) => (
            <Anchor
              key={idx}
              href={item.href}
              className={`py-0  ${
                paramData === item.href.split("=")[1]
                  ? "font-medium text-primary"
                  : ""
              }`}
              icon={item.icon}
            >
              {item.label}
            </Anchor>
          ))}
        </div>

        {/* Content */}
        <div className="flex flex-col md:w-[calc(100%-(170px+10vw))] relative">
          {paramData === "account" && <AccountSetting />}
          {paramData === "address" && <AddressSetting />}
          {paramData === "orders" && <Order />}
          {paramData === "return" && <ReturnCard />}
          {paramData === "password" && <p>Change your password securely...</p>}
          {!paramData && <p>Select an option from the menu.</p>}
        </div>
      </Wrapper>
    </ParentWrapper>
  );
}

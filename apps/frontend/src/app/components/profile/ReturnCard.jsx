"use client";
import Image from "next/image";
import Link from "next/link";
import { TbTruckReturn } from "react-icons/tb";

export default function ReturnCard() {
  return (
    <article
      className="w-full max-w-2xl border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 bg-white p-5"
      itemScope
      itemType="https://schema.org/ReturnAction"
    >
      {/* Product Info */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Image
          src="/images/product-sample.jpg"
          alt="Handcrafted Brass Temple Bell"
          width={100}
          height={100}
          className="rounded-lg object-cover flex-shrink-0"
          itemProp="object"
        />
        <div className="flex-1">
          <h2 className="text-lg font-semibold text-gray-800" itemProp="name">
            Handcrafted Brass Temple Bell
          </h2>
          <p className="text-sm text-gray-500">Order ID: #ORD12345</p>
          <p className="text-sm text-gray-500">
            Delivered on <time dateTime="2025-08-02">Aug 2, 2025</time>
          </p>
        </div>
      </div>

      {/* Divider */}
      <hr className="my-4 border-gray-200" />

      {/* Return Info */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <p className="text-sm text-gray-600" itemProp="description">
            Eligible for return until <strong>Aug 9, 2025</strong>
          </p>
          <p className="text-xs text-gray-400">
            Refund will be processed to your original payment method.
          </p>
        </div>

        <Link
          href="/returns/start?orderId=ORD12345"
          className="flex items-center justify-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors duration-300 w-full sm:w-auto"
          itemProp="url"
        >
          <TbTruckReturn size={18} /> Return Product
        </Link>
      </div>
    </article>
  );
}

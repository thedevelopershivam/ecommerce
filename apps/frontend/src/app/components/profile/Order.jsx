"use client";

import { Package, Truck, MapPin, CheckCircle } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import Image from "next/image";

const fetchOrders = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: "ORD001",
          date: "2025-08-01",
          status: "Delivered",
          product: "Wireless Headphones",
          productId: "prod001",
          price: 99.99,
          image: "/images/banners/first.jpg",
        },
        {
          id: "ORD002",
          date: "2025-08-03",
          status: "Shipped",
          product: "Smartphone Case",
          productId: "prod002",
          price: 19.99,
          image: "/images/banners/first.jpg",
        },
        {
          id: "ORD003",
          date: "2025-08-05",
          status: "Ordered",
          product: "Laptop Stand",
          productId: "prod003",
          price: 49.99,
          image: "/images/banners/first.jpg",
        },
      ]);
    }, 1000);
  });
};

const DeliveryStepper = ({ status }) => {
  const steps = [
    {
      label: "Ordered",
      icon: <Package className="w-6 h-6" />,
      status: "Ordered",
    },
    {
      label: "Shipped",
      icon: <Truck className="w-6 h-6" />,
      status: "Shipped",
    },
    {
      label: "Out for Delivery",
      icon: <MapPin className="w-6 h-6" />,
      status: "Out for Delivery",
    },
    {
      label: "Delivered",
      icon: <CheckCircle className="w-6 h-6" />,
      status: "Delivered",
    },
  ];

  const currentStepIndex = steps.findIndex((step) => step.status === status);

  return (
    <div className="flex items-center justify-between w-full max-w-3xl mx-auto">
      {steps.map((step, index) => (
        <div key={step.label} className="flex flex-col items-center relative">
          <div
            className={`flex flex-col items-center ${
              index <= currentStepIndex ? "text-primary" : "text-gray-400"
            }`}
          >
            <div
              className={`p-2 rounded-full ${
                index <= currentStepIndex ? "bg-primary/10" : "bg-gray-100"
              }`}
            >
              {step.icon}
            </div>
            <span className="text-sm mt-2 text-center">{step.label}</span>
          </div>
          {index < steps.length - 1 && (
            <div
              className={`absolute top-4 left-1/2 w-full h-1 ${
                index < currentStepIndex ? "bg-primary" : "bg-gray-200"
              }`}
              style={{ transform: "translateX(50%)", zIndex: -1 }}
            />
          )}
        </div>
      ))}
    </div>
  );
};

const OrderCard = ({ order }) => {
  return (
    <article
      itemScope
      itemType="https://schema.org/Order"
      className="bg-white border border-gray-200 rounded-lg p-6 mb-4 shadow-md w-full"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4 w-full">
        <div className="flex items-center gap-4">
          <Link href={`/products/${order.productId}`} itemProp="url">
            <Image
              src={order.image}
              alt={`${order.product} product image`}
              width={80}
              height={100}
              className="w-[80px] h-[100px] object-contain hover:opacity-80 transition-opacity"
              itemProp="image"
            />
          </Link>
          <div>
            <h3 className="text-lg font-semibold">
              Order #<span itemProp="orderNumber">{order.id}</span>
            </h3>
            <p className="text-sm text-gray-600">
              Placed on{" "}
              <time dateTime={order.date} itemProp="orderDate">
                {order.date}
              </time>
            </p>
            <Link
              href={`/products/${order.productId}`}
              itemProp="acceptedOffer"
              itemScope
              itemType="https://schema.org/Offer"
            >
              <p
                className="text-sm font-medium text-primary hover:underline"
                itemProp="name"
              >
                {order.product}
              </p>
              <meta itemProp="priceCurrency" content="USD" />
              <p className="text-sm text-gray-600" itemProp="price">
                ${order.price.toFixed(2)}
              </p>
            </Link>
          </div>
        </div>
        <div
          className="text-sm font-medium text-primary"
          itemProp="orderStatus"
        >
          {order.status}
        </div>
      </div>
      <DeliveryStepper status={order.status} />
    </article>
  );
};

export default function Order() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders().then((data) => {
      setOrders(data);
      setLoading(false);
    });
  }, []);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: orders.map((order, index) => ({
      "@type": "Order",
      position: index + 1,
      orderNumber: order.id,
      orderDate: order.date,
      orderStatus: order.status,
      acceptedOffer: {
        "@type": "Offer",
        name: order.product,
        price: order.price,
        priceCurrency: "USD",
      },
      url: `${
        process.env.NEXT_PUBLIC_SITE_URL || "https://example.com"
      }/products/${order.productId}`,
      image: `${process.env.NEXT_PUBLIC_SITE_URL || "https://example.com"}${
        order.image
      }`,
    })),
  };

  return (
    <div className="space-y-6 p-3">
      <h2 className="text-2xl font-bold">Your Orders</h2>

      {/* JSON-LD Structured Data */}
      {!loading && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}

      {loading ? (
        <p className="text-gray-600">Loading orders...</p>
      ) : orders.length > 0 ? (
        orders.map((order) => <OrderCard key={order.id} order={order} />)
      ) : (
        <p className="text-gray-600">No orders found.</p>
      )}
    </div>
  );
}

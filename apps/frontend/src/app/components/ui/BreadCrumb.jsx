"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home } from "lucide-react";

export default function Breadcrumb({className}) {
  const pathname = usePathname();

  // Split path and remove empty segments + numeric IDs
  const segments = pathname
    .split("/")
    .filter((segment) => segment.length > 0 && !/^\d+$/.test(segment)); // skip pure numbers

  return (
    <div
      aria-label="Breadcrumb"
      className={`text-sm text-gray-500 overflow-hidden max-w-[90%] text-ellipsis whitespace-nowrap line-clamp-1 ${className}`}
    >
      <ol className="flex items-center gap-1">
        {/* Home link */}
        <li>
          <Link
            href="/"
            className="flex gap-1 items-center hover:text-blue-600"
          >
            <Home size={15} /> Home
          </Link>
        </li>

        {segments.map((segment, index) => {
          const href = "/" + segments.slice(0, index + 1).join("/");
          const isLast = index === segments.length - 1;
          const label = decodeURIComponent(segment).replace(/-/g, " ");

          return (
            <li key={href} className="flex items-center gap-0.5">
              <span className="text-gray-400">/</span>
              {isLast ? (
                <span className="capitalize text-gray-500">{label}</span>
              ) : (
                <Link href={href} className="capitalize hover:text-blue-600">
                  {label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

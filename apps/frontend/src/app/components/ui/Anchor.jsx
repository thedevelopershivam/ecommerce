import Link from "next/link";

function Anchor({ children, href = "#", className, icon, isHover = true }) {
  return (
    <Link
      href={href}
      className={`${
        isHover ? "hover:text-info" : ""
      } flex items-center gap-2 capitalize ${className}`}
      scroll={false}
    >
      {icon && <span> {icon} </span>}
      {children}
    </Link>
  );
}

export default Anchor;

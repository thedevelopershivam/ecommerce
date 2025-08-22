"use client";

function Button({
  type = "button",
  children,
  icon,
  iconPosition = "left", // "left" | "right"
  onClick,
  className = "text-white bg-deep",
  ...props
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`shadow-lg py-2 text-lg rounded-md px-4 hover:shadow-none cursor-pointer duration-300 hover:scale-95 z-10 flex gap-1 justify-center items-center ${className}`}
      aria-label={typeof children === "string" ? children : "button"}
      {...props}
    >
      {icon && iconPosition === "left" && <span>{icon}</span>}
      {children}
      {icon && iconPosition === "right" && <span>{icon}</span>}
    </button>
  );
}

export default Button;
 
export function EditButton({
  type = "button",
  children,
  icon,
  iconPosition = "left", // "left" | "right"
  onClick,
  className = "text-white bg-deep",
  ...props
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`bg-deep text-white hover:bg-gray-500 duration-500 cursor-pointer hover:scale-95 text-sm px-2 py-0 border border-gray-200 rounded-md ${className}`}
      aria-label={typeof children === "string" ? children : "button"}
      {...props}
    >
      {icon && iconPosition === "left" && <span>{icon}</span>}
      {children}
      {icon && iconPosition === "right" && <span>{icon}</span>}
    </button>
  );
}


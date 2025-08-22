import React from 'react'

function ParentWrapper({ children, className = "gap-20" }) {
  return (
    <main className={`flex flex-col relative ${className}`}>{children}</main>
  );
}

export default ParentWrapper
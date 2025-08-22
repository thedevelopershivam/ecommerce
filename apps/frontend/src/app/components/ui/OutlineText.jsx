import Link from 'next/link';
import React from 'react'

function OutlineText({children, href="#"}) {
  return <Link href={href} className={`border inline-flex text-sm rounded border-green-600 font-medium px-2 py-0.5`}>{children}</Link>;
}

export default OutlineText;
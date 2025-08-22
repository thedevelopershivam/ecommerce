
import React from 'react'
// import { useRouter } from "next/navigation";
import ParentWrapper from './components/ui/ParentWrapper';
import Wrapper from './components/ui/Wrapper';
import Image from 'next/image';
import { PiHandsPrayingThin } from "react-icons/pi";


function NotFound() {
  return (
    <ParentWrapper className='bg-white'>
        <Wrapper className="flex flex-col items-center text-center mb-10">
            <div className='flex items-center'>
            {/* <Button className="bg-deep text-white float-start" href="/"> Go Back </Button> */}
            <h1 className='inline-flex flex-wrap items-center gap-1 text-[calc(20px+2vw)] text-primary font-semibold'> 
                Page Not Found, Pls Go Back
            </h1>
            </div>
            <Image width={500} height={500} src={"/images/system/not-found.gif"} alt='Rishikesh Cart Page Not Found'/>
        </Wrapper>
    </ParentWrapper>
  )
}

export default NotFound
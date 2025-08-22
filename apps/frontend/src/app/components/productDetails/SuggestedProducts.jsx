import React from 'react'
import Wrapper from '../ui/Wrapper'
import ProductCard2 from '../productCards/ProductCard2'
import ProductCard from '../productCards/ProductCard'

function SuggestedProducts() {
  return (
    <Wrapper className='grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5'>
        <ProductCard/>
        <ProductCard/>
        <ProductCard/>
        <ProductCard/>
    </Wrapper>
  )
}

export default SuggestedProducts
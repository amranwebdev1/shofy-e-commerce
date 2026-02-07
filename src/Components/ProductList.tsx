import React from 'react'
import Container from "@/Components/Container"
import ProductCart from "@/Components/ProductCart"
import {Product} from "../../Type"
interface Props{
  products:Product[]
}
const ProductList = ({products}:Props) => {
  return (
    <Container className="py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {products?.map(item => (
      <ProductCart key={item?.id} product={item} />
      ))}
    </Container>
  )
}

export default ProductList
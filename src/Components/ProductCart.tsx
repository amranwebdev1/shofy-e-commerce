import React from 'react'
import {Product} from "../../Type"
import Link from "next/link"
import Image from "next/image"
import Sidebar from "./Sidebar"
import ProductPrice from "./ProductPrice"
import AddToCartButton from "./AddToCartButton"
const ProductCart = ({product}:{product:Product;}) => {
  
  return (
    <div className="border border-gray-400 rounded-md group relative overflow-hidden">
      {/*link*/}
      <Link href={{
        pathname:`/products/${product?.id}`,
        query:{id:product?.id}
      }}>
        <Image 
        src={product?.images[0]} 
        alt="ProductImage"
        width={500} 
        height={500}
        priority={true}
        className="w-full h-64 object-contain"
        />
       <p className="absolute top-2 right-2 bg-orange-500 py-1 px-2 text-xs text-white font-bold rounded-lg animate-pulse">{product?.discountPercentage} %</p>
      </Link>
      <Sidebar product={product} />
      {/*dec*/}
      <div className="border-t border-t-gray-400 flex flex-col justify-between h-40 py-2 px-4 ">
        <div>
          <p className="text-xs text-gray-500 capitalize">{product?.category}</p>
          <h2 className="font-semibold text-base line-clamp-2">{product?.title}</h2>
          <ProductPrice product={product} />
        </div>
        <AddToCartButton product={product} />
      </div>
    </div>
  )
}

export default ProductCart
import React from 'react'
import {Product} from "../../../Type"
import Link from "next/link"
import Image from "next/image"
import PriceFormate from "../PriceFormate"
import AddToCartButton from "../AddToCartButton"
import { RxCross2 } from "react-icons/rx";
import {useDispatch} from "react-redux" 
import {removeFromCart} from "@/redux/ShofySlice"
import toast from "react-hot-toast"
import { FaCheck } from "react-icons/fa6";

const SingleProduct = ({product}:{product:Product}) => {
  const dispatch = useDispatch()
  const handleRemove = ()=>{
    dispatch(removeFromCart(product?.id));
    toast.success("Cart Remove successfullly")
  }
  return (
    <div className="flex py-6 sm:py-10">
      <Link
      href={{
        pathname:`products/${product?.id}`,
        query:{id:`${product?.id}`}
      }}
      className="w-24 h-24 sm:w-48 sm:h-48 rounded-md border border-sky-700 flex items-center justify-center overflow-hidden"
      >
        <Image 
        src={product?.images[0]} 
        alt="singleProduct"
        width={300}
        height={300}
        className="w-full h-full rounded-md object-contain p-2 bg-[#f7f7f7]"
        />
      </Link>
      {/*detalse*/} 
      <div className="ml-4 sm:ml-6 flex flex-1 flex-col justify-between">
        <div className="relative sm:grid sm:grid-cols-4 pr-9 sm:pr-0">
          <div className="flex flex-col gap-1 col-span-5">
            <h2 className="font-semibold w-full text-base">{product?.title.substring(0,80)}</h2>
            <p className="text-xs">Brand: <span className="font-medium">{product?.brand}</span></p>
            <p className="text-xs">Category: <span className="font-medium">{product?.category}</span></p>
            <div className="flex items-center gap-6 mt-2">
              <PriceFormate amount={product?.price * product?.quantity} />
              <AddToCartButton product={product} />
            </div>
          </div>
          <div className="absolute top-0 right-0">
            <button 
            onClick={handleRemove}
            className="text-xl text-gray-500 p-2 rounded-md bg-[#f7f7f7]">
              <RxCross2 />
            </button>
          </div>
          <div>
            {product?.availabilityStatus && (
              <p className="flex gap-2 items-center text-sm">
                <FaCheck className="text-green-500 font-bold" />
                <span>In Stock</span>
              </p>
            )}
          </div>
          <p className="text-sm flex items-center gap-2">
            Your Saving:
            <PriceFormate amount={product?.price * (product?.discountPercentage /100) * product?.quantity} />
          </p>
        </div>
      </div>
    </div>
  )
}

export default SingleProduct
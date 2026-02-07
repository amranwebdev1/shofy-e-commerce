import React from 'react'
import Container from "@/Components/Container"
import ProductPrice from "@/Components/ProductPrice"
import ProductImage from "@/Components/ProductImage"
import {getData} from "@/helper"
import {Product} from "@/type"
import { FaStar } from "react-icons/fa6";
import { FaRegEye } from "react-icons/fa";
import PriceFormate from "@/Components/PriceFormate"
import AddToCartButton from "@/Components/AddToCartButton"
import Image from "next/image"


const SingleProduct = async ({params}:{ params: Promise<{ id: string }> }) => {
  const {id} = await params;
  const endpoint = `https://dummyjson.com/products/${id}`;
  const product:Product = await getData(endpoint);
  return (
    <Container className="py-10 grid grid-cols-1 md:grid-cols-2 gap-10">
      {/*product image*/} 
      <ProductImage images={product?.images} />
      {/*product dec*/} 
      <div className="flex flex-col gap-4">
        <h2 className="text-3xl font-bold">{product?.title}</h2>
        <div className="flex items-center justify-between gap-5">
          <ProductPrice product={product} />
          <div className="flex items-center gap-1">
            <div className="flex items-center gap-1">
              {
                Array?.from({length:5}).map((_,index)=>{
                const filled = index+1 <= Math.floor(product?.rating);
                const hafFilled = !filled && index +1 > Math.floor(product?.rating) && 
                index  < Math.ceil(product?.rating);
                  return <FaStar key={index} 
                className={filled ? "text-[#f4af06]":hafFilled ? "text-[#fdfbba]":"text-gray-500"} 
                  />
                })
              }
            </div>
            <p className="font-bold">{`(${product?.rating.toFixed(1)}) reviews`}</p>
          </div>
        </div>
        <p className="flex gap-1 items-center">
          <FaRegEye />{" "}
          <span className="font-bold mr-1">250+</span>
          peoples are viewing this right now
        </p>
        <p className="flex gap-1">
          You are saving 
          <PriceFormate amount={product?.discountPercentage /100} className="font-bold text-green-500" />
          upon purchase
        </p>
        <div>
          <p className="text-xs tracking-wide">{product?.description}</p>
          <p className="text-base">{product?.warrantyInformation}</p>
        </div>
        <p className="font-medium">
          Brand: {product?.brand}
        </p>
        <p className="font-medium">
          Category: {product?.category}
        </p>
        <p className="font-medium capitalize">
          {product?.tags?.map((item,index)=>(
          <span key={index}>Tags: {item}{index < product?.tags?.length -1 && ","}</span>
          ))}
        </p>
        <AddToCartButton product={product} />
        <div className="flex flex-col items-center justify-center gap-3 bg-[#f7f7f7] rounded-md p-5">
          <Image src="https://shofy.reactbd.com/_next/static/media/payment.e381c2c3.webp" alt="paymentImage" width={500} height={500} className="w-auto object-cover"/>
          <p className="font-semibold">Guaranteed safe & secure checkout</p>
        </div>
      </div>
      {/*product revue*/} 
      <div className="bg-[#f7f7f7] p-10 md:col-span-2 flex flex-col md:flex-row items-center gap-10">
        {product?.reviews?.map(item => (
        <div key={item.reviewerName} className="bg-white/80 rounded-md border border-gray-500 p-5 flex flex-col gap-1">
          <p className="font-semibold">{item?.comment}</p>
          <div className="text-xs">
            <p className="font-semibold">{item?.reviewerName}</p>
            <p>{item?.reviewerEmail}</p>
          </div>
          <div className="flex items-center">
                      {
            Array?.from({length:5}).map((_,index)=>{
            const filled = index+1 <= item?.rating;
             return <FaStar key={index} 
             className={`${filled ? "text-orange-500":"text-gray-500"}`}
             />
            })
          }
          </div>
        </div>
        ))}
      </div>
    </Container>
  )
}

export default SingleProduct
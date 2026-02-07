"use client"
import React,{useState,useEffect} from 'react'
import {Product} from "../../Type"
import {RootState} from "@/redux/store"
import {useSelector} from "react-redux"
import PriceFormate from "./PriceFormate"
const ProductPrice = ({product}:{product:Product}) => {
  const [existingProduct,setExistingProduct] = useState<(Product & {quantity:number})| null>(null)
  
  const {cart} = useSelector((state:RootState)=> state?.shofy)
  useEffect(()=>{
    const avalbleProduct = cart?.find(item => item?.id === product?.id);
    if(avalbleProduct){
      setExistingProduct(avalbleProduct)
    }
  },[cart,product.id])
  
  
  const regularPrice = product?.price;
  const discountPerce = product?.price + product?.discountPercentage /100;
  return (
    <div className="flex gap-2 items-center">
      <PriceFormate amount={existingProduct ? regularPrice * existingProduct.quantity : regularPrice} className="line-through text-gray-500 font-normal" />
      <PriceFormate amount={existingProduct ? discountPerce * existingProduct.quantity : discountPerce} className="font-semibold text-sky-500" />
    </div>
  )
}

export default ProductPrice
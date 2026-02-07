"use client"
import React from 'react'
import {Product} from "../../../Type"
import {useSelector} from "react-redux"
import Button from "@/Components/Button"
import SingleProduct from "./singleProduct"
import CartSamary from "./cartSamary"


const CartProduct = () => {
  const {cart} = useSelector((state:Product)=> state?.shofy);
  return (
    <div>
      {cart?.length > 0 ?
      <>
        <h1 className="text-2xl font-bold">Shopping Cart</h1>
        <div className="mt-10 lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-12">
          <section className="lg:col-span-7">
            <div className="divide divide-gray-200 border-b border-t border-gray-200">
              {cart?.map(product => (
              <SingleProduct key={product?.id} product={product} />
             ))}
            </div>
          </section>
          <CartSamary cart={cart} />
        </div>
      </>:
      
      <div className="bg-white rounded-lg shadow shadow-2xl flex flex-col items-center justify-center gap-2 p-5">
        <h1 className="text-2xl font-bold">Shopping Cart</h1>
        <p className="text-xs text-gray-400 ">Your cart is empty. Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate in ab blanditiis officiis deleniti, amet omnis esse quisquam voluptates, eveniet, illo magnam error odit modi cumque minima a fugit aut.</p>
        <Button href="/" className="py-2 px-4 rounded-lg text-white bg-green-500 font-semibold">Go to shopping</Button>
      </div>
      }
    </div>
  )
}

export default CartProduct
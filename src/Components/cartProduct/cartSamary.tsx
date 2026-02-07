"use client"
import React,{useState,useEffect} from 'react'
import Title from "../Title"
import PriceFormate from "../PriceFormate"
import {Product} from "../../../Type"

import toast from "react-hot-toast"
import {useSession} from "next-auth/react"

const CartSamary = ({cart}:{cart:Product}) => {
  const [totalAmt,setTotalAmt] = useState<number>(0)
  const [discount,setDiscount] = useState<number>(0) 
  const {data:session} = useSession();
  useEffect(()=>{
    cart.map(item =>{
      let amt = 0;
      let disc = 0;
      amt += item?.price * item.quantity
      disc += ((item?.price *item.quantity)  / 100)*item?.quantity;
      setTotalAmt(amt)
      setDiscount(disc)
    })
  },[cart])
  
  const handlerCheckOut =async()=>{
    const response = await fetch("api/checkout",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify({
        items:cart,
        email:session?.user?.email
      })
    });
    const checkoutSession = await response?.json()
    if(checkoutSession){
      window.location.href = checkoutSession.url;
    }else{
      console.error("URL not found in response", checkoutSession);
    }
  }
  return (
    <div className="bg-gray-100 rounded-lg px-4 py-6 lg:col-span-5 sm:p-10 ">
      <Title>
        Cart Summary
      </Title>
      <div className="flex flex-col justify-center gap-3 mt-4">
        <div className="flex items-center justify-between">
          <Title>Sub total:</Title>
          <PriceFormate amount={totalAmt} />
        </div>
        <div className="flex items-center justify-between">
          <Title>Discount:</Title>
          <PriceFormate amount={discount} />
        </div>
        <div className="flex items-center justify-between">
          <Title>Payable amount:</Title>
          <PriceFormate amount={totalAmt - discount} className="font-bold" />
        </div>
      <button 
      onClick={handlerCheckOut}
      className="bg-green-500 font-bold text-white py-2 px-4 rounded-md">Check out</button>
      </div>
    </div>
  )
}

export default CartSamary
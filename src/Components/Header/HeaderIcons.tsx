"use client"
import React from 'react'
import Link from "next/link"
import { MdFavoriteBorder } from "react-icons/md";
import { BiShoppingBag } from "react-icons/bi";
import {useSelector} from "react-redux" 

import {RootState} from "@/redux/store"
const HeaderIcons = () => {
  const {cart,favorit} = useSelector((state:RootState)=> state?.shofy)
  return (
    <>
      <Link href="/favorite" className="relative text-2xl">
        <MdFavoriteBorder />
        <span className="absolute -top-1 -right-1 text-[10px] w-4 h-4 bg-[#02495e] text-white rounded-full flex items-center justify-center">
          {favorit ?.length > 0 ?favorit.length:"0"}
        </span>
      </Link>
      
      <Link href="/cart" className="relative text-2xl">
        <BiShoppingBag />
        <span className="absolute -top-1 -right-1 text-[10px] w-4 h-4 bg-[#02495e] text-white rounded-full flex items-center justify-center">
          {cart?.length > 0? cart.length : "0"}
        </span>
      </Link>
    </>
  )
}

export default HeaderIcons
import React from 'react'
import Container from "@/Components/Container"
import Link from "next/link"
import {navigation} from "@/constents/index"
import {getServerSession} from "next-auth/next"
import SignOutBtn from "../SignOutBtn"

const BottomHeader = async() => { 
  const session = await getServerSession()
  return (
    <div className="border-b border-b-gray-400">
      <Container className="flex items-center justify-between py-1">
        <div  className="text-xs md:text-sm flex items-center font-medium gap-2 md:gap-5">
        {navigation?.map((item)=>(
        
          <Link key={item?.title} href={item?.href} className="text-[#02495e]">
          {item?.title}
          </Link>
        ))}
        {session?.user ? <SignOutBtn /> :
        <p className="text-[#02495e]">
          Pleasse login to view your cart
        </p>
        }
        </div>
        <p className="hidden md:inline-flex text-xs text-gray-400">
          Hotline: <span className="text-black">+88 0123456789</span>
        </p>
      </Container>
    </div>
  )
}

export default BottomHeader
"use client"
import React from 'react'
import { LiaUser } from "react-icons/lia";
import {signIn,useSession,signOut} from "next-auth/react"
import Image from "next/image"
const SingInButton = () => {
  const {data:session} = useSession()
  console.log(session)
  return (
    <>
      {session ?
        <div 
    onClick={()=> signOut()}
    className="flex items-center gap-2 text-sm">
      <div className="border-1 border-gray-500 rounded-full text-xl p-1 w-10 h-10">
        <Image src={session?.user?.image} alt="user image" width={200} height={200}
        className="w-full h-full object-cover rounded-full"/>
      </div>
      <div>
        <p className="text-xs md:text-sm">{session?.user?.name}</p> 
        <p className="font-medium">Logout</p>
      </div>
    </div>:
    <div 
    onClick={()=> signIn()}
    className="flex items-center gap-2 text-sm">
      <div className="border-2 border-gray-700 rounded-full text-xl p-1.5">
        <LiaUser />
      </div>
      <div>
        <p className="text-xs md:text-sm">Hello,Guests</p> 
        <p className="font-medium">Login/Register</p>
      </div>
    </div>
      }
    </>
  )
}

export default SingInButton
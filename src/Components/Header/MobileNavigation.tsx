"use client"
import React,{useState} from 'react'
import { RiMenu3Fill } from "react-icons/ri";
import {Dialog, DialogPanel } from '@headlessui/react'
import { IoMdClose } from "react-icons/io";
import {navigation} from "@/constents/index"
import Link from "next/link"
import SocialLinks from "../SocialLinks"
const MobileNavigation = () => {
  const [isOpen, setIsOpen] = useState(false)

  const handleClick = ()=>{
    setIsOpen(!isOpen)
  }
  return (
  <>
    <div
    onClick={handleClick}
    className="md:hidden text-gray-500 text-2xl duration-300 cursor-pointer">
      <RiMenu3Fill />
    </div>
    <Dialog 
    open={isOpen} 
    as="div" 
    className="relative z-50 md:hidden text-white" 
    onClose={()=> setIsOpen(false)} __demoMode>
        <div className="fixed inset-0 z-10 w-screen bg-black/90 p-4 flex items-center justify-center">
            <DialogPanel
              transition
              className="w-[95%] max-w-md rounded-xl bg-white/5 p-6 backdrop-blur-2xl duration-300 ease-out data-closed:transform-[scale(95%)] data-closed:opacity-0 absolute top-10"
            >
              <div className="flex justify-between">
                <h3>Navigation Menu</h3>
                <button onClick={()=> setIsOpen(false)} className="text-2xl cursor-pointer">
                  <IoMdClose />
                </button>
              </div>
              <div className="flex flex-col mt-10 gap-5">
                {navigation?.map((item)=>(
                <Link
                onClick={()=> setIsOpen(false)}
                key={item?.title} href={item?.href} className="flex items-center gap-4 relative">
                  <span className="w-2.5 h-2.5 rounded-full border border-white"/>
                  {item?.title}
                  <span className="w-full h-[1px] bg-white/50 absolute -bottom-2"/>
                </Link>
                ))}
              </div>
              <SocialLinks />
            </DialogPanel>
        </div>
      </Dialog>
    </>
  )
}

export default MobileNavigation
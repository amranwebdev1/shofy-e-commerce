import React from 'react'
import Container from "@/Components/Container"
import { FaTruckFast } from "react-icons/fa6";
import { IoIosArrowDown } from "react-icons/io";
const TopHeader = () => {
  return (
    <div className="bg-[#010f1c] text-gray-200">
      <Container className="flex justify-between">
        <p className="w-full md:w-auto text-sm flex items-center justify-center md:justify-normal font-medium py-1">
          <FaTruckFast className="text-[#ffb342] text-2xl mr-1"/>FREE Express Shipping On Orders $1000+</p>
        <div className="hidden md:inline-flex text-sm text-white">
          <p className="topHeader">English <IoIosArrowDown className="mt-1"/></p>
          <p className="topHeader">USD <IoIosArrowDown className="mt-1"/></p>
          <p className="topHeader">Setings <IoIosArrowDown className="mt-1"/></p>
        </div>
      </Container>
    </div>
  )
}

export default TopHeader
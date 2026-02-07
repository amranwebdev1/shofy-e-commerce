import React from 'react'
import Container from "@/Components/Container"
import {banner} from "@/constents"
import Image from "next/image"
import Button from "@/Components/Button"
import { IoIosArrowRoundForward } from "react-icons/io";
const Banner = () => {
  return (
    <div className="bg-[#115061] py-20 text-[#f4f6f7]">
      <Container className="flex flex-col md:flex-row items-center justify-center md:justify-between gap-5">
        <div>
          <p className="text-base font-semibold">{banner?.priceText}</p>
        <h2 className="text-5xl font-bold max-w-[500px]">{banner?.title}</h2>
        <p className="text-lg font-bold">
          {banner?.textOne}
          <span className="text-yellow-500"> {banner?.offer}</span> of 
          {banner?.textTwo}
        </p>
        <Button
        href={banner?.buttonLink}
        className="inline-flex items-center bg-white px-4 py-2 rounded-xl font-medium"
        >shop now <IoIosArrowRoundForward className="text-2xl animate-ping"/></Button>
        </div>
        <Image src={banner.image} alt="banner img" width={400} height={400}/>
      </Container>
    </div>
  )
}

export default Banner
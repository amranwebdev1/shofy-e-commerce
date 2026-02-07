import React from 'react'
import Container from "@/Components/Container";
import Image from "next/image"
import Link from "next/link"
import Logo from "@/assets/logo.png"
import SocialLinks from "@/Components/SocialLinks"
import Title from "./Title"
import {navigation} from "@/constents"
import { MdEmail } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
const Footer = () => {
  return (
    <div className="bg-[#f0fcff] py-10 lg:py-20">
      <Container className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <div>
          <Link href="/">
            <Image src={Logo} alt="logo" className="w-28"/>
          </Link>
          <p className="mt-5">We are a team of designers and developers that create high quality WordPress</p>
          <SocialLinks
          className="mt-4 gap-2"
          iconStyle="bg-white border border-blue-500 p-3 rounded-md -mt-2" />
        </div>
        
        <div>
          <Title>My Account</Title>
          <div className="flex flex-col justify-center gap-3 font-bold mt-4">
            {navigation?.map(item => (
            <Link 
            key={item?.title} 
            href={item?.href}
            className="pl-5"
            >
              <li>{item?.title}</li></Link>
            ))}
          </div>
        </div>
        
        <div>
          <Title>Information</Title>
          <div className="flex flex-col justify-center gap-3 font-bold mt-4">
            {navigation?.map(item => (
            <Link 
            key={item?.title} 
            href={item?.href}
            className="pl-5"
            >
              <li>{item?.title}</li></Link>
            ))}
          </div>
        </div>
        
        <div>
          <Title>Talk to Us</Title>
          <p className="text-xs md:text-sm">Got Questions? Call us</p>
          <Title>+670 413 90 762</Title>
          <Link href="/" className="flex gap-2 sm text-gray-400  items-center">
            <MdEmail />
             shofy@suppert.com
          </Link>
          <Link href="/" className="flex gap-2 sm text-gray-400 items-center">
            <FaLocationDot />
             Dhaka, Bangladesh
          </Link>
        </div>
      </Container>
    </div>
  )
}

export default Footer
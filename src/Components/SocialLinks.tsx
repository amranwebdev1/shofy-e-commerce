import React from 'react'
import { FaFacebookF } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Link from "next/link"
import {twMerge} from "tailwind-merge"

interface Props {
  className?:string; 
  iconStyle?:string
}
const SocialLinks = ({className,iconStyle}:Props) => {
  const link = [
    {icon:<FaFacebookF />,
    link:"/"},
    
    {icon:<FaGithub />,
    link:"/"},
    
    {icon:<FaYoutube />,
    link:"/"},
    
    {icon:<FaXTwitter />,
    link:"/"}
    ]
  return (
    <div className={twMerge("mt-8 flex items-center gap-5 text-xl",className)}>
      {link?.map((item,index) => (
      <Link 
      key={index} 
      href={item?.link} 
      className={twMerge("p-1 rounded-full border border-white/70",iconStyle)}>
        {item?.icon}
      </Link>
      ))}
    </div>
  )
}

export default SocialLinks
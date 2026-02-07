import React from 'react'
import {twMerge} from "tailwind-merge"
import Link from "next/link"
interface Props {
  children:React.ReactNode;
  className:string; 
  href:string;
}
const Button = ({children,className,href}:Props) => {
  return (
    <>
    {href ? (
    <Link 
    href={href}
    className={twMerge("text-black",className)}>
      {children}
    </Link>)
    :(
    <button className={twMerge("text-black",className)}>
      {children}
    </button>)
    }
 </>
  )
}

export default Button
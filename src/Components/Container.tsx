import React from 'react'
import {twMerge} from "tailwind-merge"
const Container = ({children,className}:{children:React.ReactNode;className?:string}) => {
  return (
    <div className={twMerge("max-w-[1140px] mx-auto px-4",className)}>{children}</div>
  )
}

export default Container
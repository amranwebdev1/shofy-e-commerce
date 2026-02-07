import React from 'react'
import {twMerge} from "tailwind-merge"
const Title = ({children,className}:{children:React.ReactNode;className?:string}) => {
  return (
    <h2 className={twMerge("text-xl font-semibold flex items-center",className)}>
      {children}
    </h2>
  )
}

export default Title
"use client"
import React,{useState} from 'react'
import Image from "next/image"

type Props = {
  images:string[];
}
const ProductImage = ({images}:Props) => {
  const [currentImage,setCurrentImage] = useState(images?.[0])
  return (
    <div className="flex flex-col-reverse md:flex md:flex-row float-start">
      <div className={`flex flex-row justify-center md:flex-col md:justify-normal cursor-pointer `}>
        {images?.map((item,index)=>(
        <Image key={index} src={item} alt="singleImage" width={200} height={200}
        className={`w-24 h-24 border border-gray-200 p-2 m-1 object-contain rounded-sm ${currentImage === item && 'border-gray-500'}`}
        onClick={()=> setCurrentImage(item)}
        />
        ))}
      </div>
      <div className="w-full max-h-[550px] bg-gray-100 rounded-md md:ml-4">
        <Image src={currentImage} alt="singleImage" width={500} height={500}
        className="w-full h-full object-contain"
        />
      </div>
    </div>
  )
}

export default ProductImage
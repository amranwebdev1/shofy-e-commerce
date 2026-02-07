"use client"
import React,{useState,useEffect,useRef} from 'react'
import { RiSearchLine } from "react-icons/ri";
import { RiCloseLine } from "react-icons/ri";
import {getData} from "@/helper"
import {Product} from "../../../Type"
import Link from "next/link"

const SearchInput = () => {
  const [search,setSearch] = useState('')
  const [products,setProducts] = useState<Product[]>([])
  const [filterProduct,setFilterProduct] = useState<Product[]>([]);
  
  
  const [isInputFicus,setIsInputFicus] = useState(false)
  const searchContainerRef = useRef<HTMLDivElement | null>(null);
  
  useEffect(()=>{
    const getProduct = async()=>{
      const endpoint = "https://dummyjson.com/products";
      try{
        const data = await getData(endpoint);
        setProducts(data?.products)
      }catch(error){
        console.log("data fatching error",error)
      }
    }
    getProduct()
  },[])
  
  useEffect(()=>{
    if(search.trim()){
      const filterd = products?.filter((item:Product)=>
      item?.title.toLowerCase().includes(search.toLowerCase())
    )
    setFilterProduct(filterd)
    }else{
      setFilterProduct([])
    }
  },[search,products])
  
  
  
  useEffect(()=>{
    const handleFocus =(e:FocusEvent)=>{
      if (
  searchContainerRef.current &&
  e.target instanceof Node &&
  !searchContainerRef.current.contains(e.target)
) {
  setIsInputFicus(false)
}
    }
    document.addEventListener("mousedown",handleFocus);
    return ()=>{
      document.removeEventListener("mousedown",handleFocus)
    }
  },[])
  return (
    <div ref={searchContainerRef} className="hidden md:inline-flex flex-1 h-10 relative">
    <input type="text" placeholder="search products here..." className="w-full h-full border-2 border-[#026786] outline-none px-4"
    value={search}
    onChange={(e)=> setSearch(e.target.value)}
    onFocus={()=> setIsInputFicus(true)}
    />
    {search && <RiCloseLine
    onClick={()=> setSearch("")}
    className="text-xl absolute top-2.5  right-12 cursor-pointer duration-200"/>}
    <span className="w-10 h-10 bg-[#026786] inline-flex items-center justify-center text-white absolute top-0 right-0 hover:bg-[#003140]">
      <RiSearchLine />
    </span>
{(isInputFicus && search && (
<div className="absolute top-12 w-full h-auto bg-white text-black rounded-md overflow-y-auto p-3 max-h-[400px]">
  {filterProduct.length > 0 ? filterProduct?.map(item => (
  <Link
  key={item?.id}
  href={`/products/${item?.id}`}
  className="flex border-b border-b-gray-300 gap-2 items-center p-2 font-semibold"
  >
    <RiSearchLine />
    {item?.title}
  </Link>
  )):(<div className="flex items-center justify-center gap-1 font-medium">
  <p>Nothing match </p>
  <span className="font-bold"> {`"${search}"`}</span>
  <p>Pleass try again</p>
</div>)}
</div>
))}
    </div>
  )
}

export default SearchInput
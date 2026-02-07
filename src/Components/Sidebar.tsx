"use client"
import React,{useState,useEffect} from 'react'
import { FaCartShopping } from "react-icons/fa6";
import { FaRegEyeSlash } from "react-icons/fa6";
import { MdFavoriteBorder } from "react-icons/md";
import {useSelector,useDispatch} from "react-redux" 
import {Product} from "../../Type"
import { MdFavorite } from "react-icons/md";
import {addToFavorit} from "../redux/ShofySlice" 
import toast from "react-hot-toast"

const Sidebar = ({product}:{product:Product}) => {
  const [existingProduct,setExistingProduct] = useState<Product | null>(null);
  const {favorit} = useSelector((state)=> state?.shofy);
  useEffect(()=>{
    const existing = favorit.find(item => item.id === product.id);
    if(existing){
      setExistingProduct(existing)
    }else{
      setExistingProduct(null)
    }
  },[favorit,product,existingProduct])
  
  const dispatch = useDispatch();
  const handler = ()=>{
    dispatch(addToFavorit(product))
    if(existingProduct){
      toast.success("remove from favorite successfully")
    }else{
      toast.success("Add to favorite successfully")
    }
  }
  return (
    <div className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col gap-4 bg-white rounded-md items-center shadow-2xl transform translate-x-0 group-hover:translate-x-0">
      <button className="p-2 text-2xl">
        <FaCartShopping />
      </button>
      <button className="p-2 text-2xl border-y-gray-400">
        <FaRegEyeSlash />
      </button>
      <button
      onClick={handler}
      className="p-2 text-2xl">
        {existingProduct ? <MdFavorite className="text-green-500" /> : <MdFavoriteBorder />}
      </button>
    </div>
  )
}

export default Sidebar
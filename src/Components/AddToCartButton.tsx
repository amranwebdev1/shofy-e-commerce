"use client"
import React,{useState,useEffect} from 'react'
import {RootState} from "@/redux/store"
import {Product} from "../../Type"
import {useDispatch,useSelector} from "react-redux"
import {addToCart,diCressProduct,inCressProduct} from "../redux/ShofySlice";
import toast from 'react-hot-toast';
import { FaPlus } from "react-icons/fa6";
import { FaMinus } from "react-icons/fa6";

const AddToCartButton = ({product}:{product:Product}) => {
  const [existingProduct,setExistingProduct] = useState<(Product & { quantity: number }) | null>(null)
  
  const {cart} = useSelector((state:RootState)=> state?.shofy)
  useEffect(()=>{
    const avalbleProduct = cart?.find(item => item?.id === product?.id);
    if(avalbleProduct){
      setExistingProduct(avalbleProduct)
    }
  },[cart,product.id])
  const dispatch = useDispatch();
  const handleAddToCart = ()=>{
    if(dispatch){
      dispatch(addToCart(product))
      toast.success(`${product?.title.substring(0,10)}...Added successfully`)
    }
  }
  return (
    <>
      {existingProduct ?
      <div className="flex items-center justify-center gap-3 p-2">
        <button 
        onClick={()=> dispatch(diCressProduct(product?.id),toast.success("Quantity Added"))}
        disabled={existingProduct?.quantity <= 1}
        className="bg-[#f7f7f7] text-black  p-2 rounded-full duration-200 border-[1px] cursor-pointer hover:bg-white disabled:text-gray-300">
          <FaMinus />
        </button>
        <p className="font-semibold text-center">{existingProduct?.quantity}</p>
        <button 
        onClick={()=> dispatch(inCressProduct(product?.id),toast.success("Quantity Added"))}
        className="bg-[#f7f7f7] text-black  p-2 rounded-full duration-200 border-[1px] cursor-pointer hover:bg-white disabled:text-gray-300">
          <FaPlus />
        </button>
      </div>:
      <button onClick={handleAddToCart} className="bg-orange-500 text-white font-bold rounded-full py-2 px-4">Add to Cart</button>
       }
    </>
  )
}

export default AddToCartButton
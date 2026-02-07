'use server'
import React from 'react'
import Container from "@/Components/Container"
import CartProduct from "@/Components/cartProduct/cartProduct"
import {getServerSession} from "next-auth/next"
import {redirect} from "next/navigation"

const Cartpage = async () => {
  const session = await getServerSession();
  if(!session?.user){
    redirect("/")
  }
  return (
    <Container className="py-10">
      <CartProduct />
    </Container>
  )
}

export default Cartpage
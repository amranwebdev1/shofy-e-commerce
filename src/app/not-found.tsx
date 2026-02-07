import React from 'react'
import Container from "@/Components/Container"
import Link from "next/link"
const NotFound = () => {
  return (
    <Container className="h-[50vh] flex flex-col items-center justify-center">
      <h1 className="font-bold text-3xl">404</h1>
      <h2 className="font-medium text-2xl text-gray-500">Oops! Page Not Found</h2>
      <p className="text-lg">{"The page you're looking for seems to have wandered off into the digital void. Don't worry though, we'll help you find your way back to something amazing!"}</p>
      <Link href="/"
      className="px-4 py-2 bg-green-500 rounded-md text-xl text-white font-bold"
      >Go to Home</Link>
    </Container>
  )
}

export default NotFound
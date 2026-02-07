
import React from 'react'
import Image from "next/image"
import Container from "@/Components/Container"
import Logo from "@/assets/logo.png"
import SearchInput from "./SearchInput"
import Link from "next/link"

import HeaderIcons from "./HeaderIcons"
import MobileNavigation from "./MobileNavigation"
import SingInButton from "@/Components/SingInButton"
const MiddleHeader = () => {
  
  
  return (
    <div className="border-b-[1px] border-b-gray-400">
      <Container className="py-5 flex items-center gap-4 md:gap-6 lg:gap-20 justify-between">
        <Link href="/">
          <Image src={Logo} alt="logo" className="w-28"/>
        </Link>
        <SearchInput />
        <div className="hidden md:inline-flex items-center gap-3">
          <SingInButton />
          <HeaderIcons />
        </div>
        <MobileNavigation />
      </Container>
    </div>
  )
}

export default MiddleHeader 
"use client"
import Image from 'next/image'
import Link from 'next/link'
import React, { useContext } from 'react'
import { Mycontext } from '../ContextProvider'

const Navbar = () => {
  console.log("navbar",useContext(Mycontext))
  const{state}=useContext(Mycontext)
  return (
    <div className='navbar'>
        <Image 
        src={"https://png.pngtree.com/png-clipart/20190611/original/pngtree-wolf-logo-png-image_2306634.jpg"}
        width={50}
        height={50}
        alt='logo'
        />
        <ul className='navitems'>
            <Link href={"/"}>Home</Link>
            <Link href={"/contact"}>Contact</Link>
            <Link href={"/About"}>About</Link>
            <Link href={"/cart"}><i className="fa-solid fa-cart-shopping"></i>{state.cart.length}</Link>
            {state.connecteduser?<Link href={"/dashboard"}>Dashboard</Link>:null}
            {!state.connecteduser?<Link href={"/login"}>Login</Link>:null}
        </ul>
    </div>
  )
}

export default Navbar
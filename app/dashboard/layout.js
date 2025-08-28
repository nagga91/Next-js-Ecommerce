"use client"
import { Mycontext } from '@/components/ContextProvider'
import ProtectedRoute from '@/components/ProtectedRoute'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useContext, useEffect, useState } from 'react'



// export const metadata={
//     title:"dashboard Admin"
// }
const Dashboardlayout = ({children}) => {
//   const router=useRouter()
//  console.log(router)
// const [connecteduser,setConnected]=useState(null)
//     useEffect(()=>{
//        const user= localStorage.getItem("connecteduser")
//        console.log(user)
//        if(user){
//         setConnected(JSON.parse(user))
//        }
//     },[router])
//     console.log(connecteduser)
//     if (!connecteduser || connecteduser.role!=="admin") {
//       router.push("/login")
//       return <>redirection...</>
//     }
  const {dispatch}=useContext(Mycontext)
  return (
     <ProtectedRoute> 
    <div className='layout_dashboard'>
         <div style={{
        background:"black",
        color:"white",
        height:"auto",
        width:"200px",
        display:"flex",
        flexDirection:'column',
        padding:"1%",
        gap:"30px"
    }}>
        <Link style={{color:"white",textDecoration:"none"}} href={"/dashboard"}>Dashboard</Link>
        <Link style={{color:"white",textDecoration:"none"}} href={"/dashboard/orders"}>Orders</Link>
        <Link style={{color:"white",textDecoration:"none"}} href={"/dashboard/products"}>products</Link>
        <Link style={{color:"white",textDecoration:"none"}} href={"/dashboard/add"}>Add product</Link>
        <Link style={{color:"white",textDecoration:"none"}} href={"/login"}  onClick={()=>dispatch({type:"LOGOUT"})}>Log out</Link>
    </div>
    <section style={{padding:"2%",width:"100%"}}>
    
          {children}
    
      
    </section>
    </div>
  </ProtectedRoute> 
  )
}

export default Dashboardlayout
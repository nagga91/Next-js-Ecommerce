"use client"
import { useRouter } from 'next/navigation'
import React, {  useContext, useEffect, useState } from 'react'
import { Mycontext } from './ContextProvider'

const ProtectedRoute = ({children}) => {
    const router=useRouter()
    const{state}=useContext(Mycontext)
    useEffect(()=>{
       if(!state.connecteduser || state.connecteduser.role!=="admin"){
        router.push("/login")
       }
       
      
    },[])
    
    if(!state.connecteduser || state.connecteduser.role!=="admin"){
        return <h1>Loading...</h1>
    }
    
         return children
    
 
  
  
}

export default ProtectedRoute
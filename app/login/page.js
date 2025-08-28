"use client"
import { Mycontext } from '@/components/ContextProvider'
import { useRouter } from 'next/navigation'
import React, { useContext, useState } from 'react'

const Login = () => {
    const [user,setuser]=useState({email:"",password:""})
    const {state,dispatch}=useContext(Mycontext)
    const router=useRouter()

    const handleSubmit=(e)=>{
        e.preventDefault()
        const existuser=state.users.find(u=>u.email==user.email && u.password==user.password)
        if (existuser) {
            localStorage.setItem("connecteduser",JSON.stringify(existuser))
            dispatch({type:"GETCURRENT",payload:existuser})
            router.push("/dashboard")
        }
        else{
            alert("invalid credentials")
        }
    }

  return (
    <div className='login'>
        <h1>Welcome to our Ecommerce website</h1>
        <form>
            <label>Email</label>
            <input onChange={(e)=>setuser({...user,email:e.target.value})} type='email' placeholder='email'/>
            <label>Password</label>
            <input onChange={(e)=>setuser({...user,password:e.target.value})} type='password' placeholder='******'/>
            <button onClick={handleSubmit} className='shop' type='submit'>Sign In</button>
        </form>
    </div>
  )
}

export default Login
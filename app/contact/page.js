"use client"
import Image from 'next/image'
import React, { useState } from 'react'

const Contact = () => {
  const[userMessage,setUsermessage]=useState({name:"",email:"",message:""})
  
 
  return (
    <div className='contact'>
        <h1>Contact Us</h1>
        <section style={{display:"flex",justifyContent:"center",gap:"40px"}}>
          <Image
          src={"https://www.shutterstock.com/image-photo/hand-show-icon-address-phone-600nw-2475999141.jpg"}
          width={400}
          height={400}
          alt='contact us'
          />
          <form className='form_contact'>
            <label>Name</label>
            <input onChange={(e)=>setUsermessage({...userMessage,name:e.target.value})} type='text' placeholder='Name'/>
            <label>Email</label>
            <input onChange={(e)=>setUsermessage({...userMessage,email:e.target.value})} type='email' placeholder='Email'/>
            <label>Message</label>
            <textarea onChange={(e)=>setUsermessage({...userMessage,message:e.target.value})} placeholder='message'></textarea>
            <button className='shop'>Send Message</button>
          </form>
        </section>
    </div>
  )
}

export default Contact
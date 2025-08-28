"use client"
import { Mycontext } from '@/components/ContextProvider'
import React, { useContext, useState } from 'react'

const AddProduct = () => {
    const{dispatch}=useContext(Mycontext)
    const [product,setProduct]=useState({title:"",image:"",description:"",category:"men's clothing",price:0,id:Math.random()})
    console.log(product)
    const handlesubmit=(e)=>{
        e.preventDefault()
        dispatch({type:"ADDPRODUCT",payload:product})
        alert("the product added")
    }
  return (
    <div>
        <form className='form_contact' onSubmit={handlesubmit}>
            <label>
                Title
            </label>
            <input required onChange={(e)=>setProduct({...product,title:e.target.value})} type='text' placeholder='put the title of your product'/>
             <label>
                Category
            </label>
            <select defaultValue={"men's clothing"} required onChange={(e)=>setProduct({...product,category:e.target.value})}>
               
                <option value={"men's clothing"}>men's clothing</option>
                <option value={"jewelery"}>jewelery</option>
                <option value={"electronics"}>electronics</option>
                <option value={"women's clothing"}>women's clothing</option>
            </select>
             <label>
                Image
            </label>
            
            <input required onChange={(e)=>setProduct({...product,image:e.target.value})} type='text' placeholder='link of the picture'/>

             <label>
                Price
            </label>
            <input required type='number' onChange={(e)=>setProduct({...product,price:e.target.value})}/>
             <label>
                description
            </label>
            <textarea required onChange={(e)=>setProduct({...product,description:e.target.value})} placeholder='description' cols={30} rows={10}></textarea>
            
            <button type='submit' className='shop'>Submit</button>
        </form>
    </div>
  )
}

export default AddProduct
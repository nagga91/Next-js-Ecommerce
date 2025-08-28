"use client"
import React, { useContext, useState } from 'react'
import { Mycontext } from './ContextProvider'

const Modal_Product = ({productData}) => {
    console.log(productData)
    const{dispatch}=useContext(Mycontext)
        const [product,setProduct]=useState({
            title:productData.title,
            image:productData.image,
            description:productData.description,
            category:productData.category,
            price:productData.price,
            id:productData.id})
      const handlesubmit=(e)=>{
        e.preventDefault()
        dispatch({type:"EditProduct",payload:{id:product.id,data:product}})
        alert("the product updated")
    }
    const [show,setshow]=useState(false)
  return (
    <div>
        <button onClick={()=>setshow(true)}>
                  Edit
                </button>

           {show?
                 <div className='modal'>
        <div style={{width:"100%",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <h3>update Product</h3>
            <button onClick={()=>setshow(false)}>X</button>
        </div>
         <form className='form_contact' style={{width:"100%"}} onSubmit={handlesubmit}>
            <label>
                Title
            </label>
            <input defaultValue={productData.title} required onChange={(e)=>setProduct({...product,title:e.target.value})} type='text' placeholder='put the title of your product'/>
             <label>
                Category
            </label>
            <select defaultValue={productData.category} required onChange={(e)=>setProduct({...product,category:e.target.value})}>
               
                <option value={"men's clothing"}>men's clothing</option>
                <option value={"jewelery"}>jewelery</option>
                <option value={"electronics"}>electronics</option>
                <option value={"women's clothing"}>women's clothing</option>
            </select>
             <label>
                Image
            </label>
            
            <input defaultValue={productData.image} required onChange={(e)=>setProduct({...product,image:e.target.value})} type='text' placeholder='link of the picture'/>

             <label>
                Price
            </label>
            <input defaultValue={productData.price} required type='number' onChange={(e)=>setProduct({...product,price:e.target.value})}/>
             <label>
                description
            </label>
            <textarea defaultValue={productData.description} required onChange={(e)=>setProduct({...product,description:e.target.value})} placeholder='description' cols={30} rows={10}></textarea>
            
            <button type='submit' className='shop'>Submit</button>
        </form>
    </div>
    :
    null}
    </div>
   
  )
}

export default Modal_Product
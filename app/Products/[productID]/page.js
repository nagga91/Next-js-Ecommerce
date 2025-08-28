"use client"
import AddToCart from '@/components/AddToCart'
import { Mycontext } from '@/components/ContextProvider'
import Image from 'next/image'
import { useParams } from 'next/navigation'
import React, { useContext, useEffect, useState } from 'react'

const ProductDetails = ({params}) => {
   const {state}=useContext(Mycontext) 

   const {productID}=useParams()
  //  console.log(productParams)
    const [product,setProduct]=useState(null)
    useEffect(()=>{
      console.log(state)
      const data=state.products.find(el=>el.id==productID)
      console.log(data)
      setProduct(data)
    },[productID])
  console.log("first")
  return (
    <div className='product_details'>
        <Image
        src={product?.image ?product?.image :"https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png"}
        width={300}
        height={400}
        alt='Product_image'
        />
        <div>
            <h4>
                {product?.category}
            </h4>
            <h1>
                {product?.title}
            </h1>
            <h3>Price: {product?.price} $ </h3>
            <p>
                {product?.description}
            </p>
            <AddToCart product={product}/>
        </div>
    </div>
  )
}

export default ProductDetails
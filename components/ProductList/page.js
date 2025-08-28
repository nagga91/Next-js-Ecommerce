"use client"
 import Image from 'next/image'
import Link from 'next/link'
import { useContext } from 'react'
import { Mycontext } from '../ContextProvider'
// import React, { useEffect, useState } from 'react'

// const ProductList = () => {
//     const [products,setproducts]=useState([])
//     useEffect(()=>{
//         fetch('https://fakestoreapi.com/products')
//   .then(response => response.json())
//   .then(data => setproducts(data));
//     },[])
//     console.log(products)
//   return (
//     <div className='productlist'>
//        {
//         products.map(product=>
//             <div className='card'  key={product.id}>
//                 <Image
//                 src={product.image}
//                 width={200}
//                 height={300}
//                 alt='product'
//                 />
//                 <h1 style={{height:"50px",fontSize:"0.8rem"}}>{product.title}</h1>
//                 <h1 style={{fontSize:"1rem"}}>Price: {product.price} $</h1>
//             </div>
//         )
//        }
//     </div>
//   )
// }

// export default ProductList

export default function ProductList(){
  const {state}=useContext(Mycontext)
    console.log("productslist",state)
  return(
    <div className='productlist'>
        {
         state.products.map(product=>
          <Link className='card' href={`/Products/${product.id}`} key={product.id}>
             <div   >
                 <Image
                 src={product.image}
                 width={200}
                 height={300}
                 alt='product'
                 />
                 <h1 style={{height:"50px",fontSize:"0.8rem"}}>{product.title}</h1>
                 <h1 style={{fontSize:"1rem"}}>Price: {product.price} $</h1>
             </div>
             </Link>
         )
        }
     </div>
  )

}
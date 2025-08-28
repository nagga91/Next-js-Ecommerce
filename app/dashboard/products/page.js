"use client"

import { Mycontext } from "@/components/ContextProvider"
import Modal_Product from "@/components/Modal_Product"
import Image from "next/image"
import { useContext, useState } from "react"


const Products = () => {
 const {state,dispatch}=useContext(Mycontext)
 
  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>Image</th>
            <th>Category</th>
            <th>Title</th>
            <th>Price</th>
            <th>Remove/edit</th>
          </tr>
        </thead>
        <tbody>
          {state.products.map(product=>
            <tr key={product.id}>
              <td>
                <Image
                src={product.image}
                width={50}
                height={50}
                alt={product.title}
                />
              </td>
              <td>
                {product.category}
              </td>
              <td>
                {product.title}
              </td>
              <td>
                {product.price}
              </td>
              <td>
                <button onClick={()=>dispatch({type:"DELETEPRODUCT",payload:{id:product.id}})}>
                  X
                </button>
                
               <Modal_Product productData={product} />
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export default Products
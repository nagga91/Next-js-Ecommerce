"use client"
import React, { useContext } from 'react'
import { Mycontext } from './ContextProvider'

const AddToCart = ({product}) => {
    const {dispatch}=useContext(Mycontext)
  return (
    <div>
        <button className='shop' onClick={()=>dispatch({type:"ADDTOCART",payload:{...product,quantity:1}})}>Add to Cart</button>
    </div>
  )
}

export default AddToCart
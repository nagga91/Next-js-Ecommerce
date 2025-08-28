"use client"
import { Mycontext } from '@/components/ContextProvider'
import Image from 'next/image'
import React, { useContext, useState } from 'react'

const ShoppingCart = () => {
    const {state,dispatch}=useContext(Mycontext)
    const [user,setuser]=useState({name:"",email:"",phone:"",address:""})
    const total=state.cart.reduce((acc,el)=>acc+el.price*el.quantity,0).toFixed(2)
    const handleSubmit=(e)=>{
        e.preventDefault()
        if(state.cart.length==0 || !user.address || !user.name || !user.phone || !user.email){
            alert("all fields are required and the shopping cart must contain at least one product")
        }
        else{
           dispatch({type:"CreateOrder",payload:{user,cart:state.cart,id:Math.random(),total:Number(total)}}) 
           alert("Order Created we will call you to confirm")
           dispatch({type:"ClearCart"})
        }
    }
  return (
    <div className='shopping'>
        <section className='shopping_table'>
            {state.cart.length?<table>
                <thead>
                     <tr>
                    <th>title</th>
                    <th>image</th>
                    <th>price</th>
                    <th>quantity</th>
                    <th>remove</th>
                </tr>
                </thead>
                <tbody>
                    {state.cart.map(product=>
                     <tr key={product.id}>
                    <td>{product.title}</td>
                    <td>
                        <Image
                        src={product.image}
                        width={50}
                        height={50}
                        alt='product'
                        />
                    </td>
                    <td>{product.price}$</td>
                    <td>{product.quantity}</td>
                    <td>
                        <button onClick={()=>dispatch({type:"RemovefromCart",payload:{id:product.id}})} className='shop'>
                            X
                        </button>
                    </td>
                </tr>
                )}
                </tbody>
               
                
               
            </table>:
            <h1>Your Shopping Cart is empty</h1>}
            <button onClick={()=>dispatch({type:"ClearCart"})} className='shop'>Clear Cart</button>
        </section>
        <section className='shopping_order'>
            <h1>
                Total Amount
            </h1>
            <h2>{total}$</h2>
            <form onSubmit={handleSubmit} className='form_contact'>
                <label>Name</label>
                <input onChange={(e)=>setuser({...user,name:e.target.value})} type='text'/>
                 <label>Phone</label>
                <input onChange={(e)=>setuser({...user,phone:e.target.value})} type='text'/>
                 <label>Email</label>
                <input onChange={(e)=>setuser({...user,email:e.target.value})} type='email'/>
                 <label>Address</label>
                <input onChange={(e)=>setuser({...user,address:e.target.value})} type='text'/>
            <button className='shop'>
                Create order
            </button>
            </form>
          
        </section>
    </div>
  )
}

export default ShoppingCart
"use client"
import { Mycontext } from '@/components/ContextProvider'
import Modal_order from '@/components/Modal_order'
import React, { useContext, useState } from 'react'

const Orders = () => {
const {state}=useContext(Mycontext)
const [show,setshow]=useState(false)
  return (
    <div>
      <table className='Orders_table'>
        <thead>
          <tr>
          <th>Username</th>
          <th>Phone number</th>
          <th>Address</th>
          <th>Total</th>
          <th>Show cart</th>
          </tr>
        </thead>
        <tbody>
          {
            state.orders.map(order=>
               <tr key={order.id}>
            <td>{order.user.name}</td>
            <td>{order.user.phone}</td>
            <td>{order.user.address}</td>
            <td>{order.total}$</td>
            <td>
              <button onClick={()=>setshow(!show)}>show</button>
            </td>
              <td style={{display:show?"block":"none"}}>
                
                 <Modal_order cart={order.cart} setshow={setshow}/>
                
              </td>
          </tr>
            )
          }
         
        </tbody>
      </table>
    </div>
  )
}

export default Orders
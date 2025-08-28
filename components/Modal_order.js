import Image from 'next/image'
import React from 'react'

const Modal_order = ({cart,setshow}) => {
  return (
    <div className='modal'>
        <div style={{width:"100%",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <h3>Cart details</h3>
            <button onClick={()=>setshow(false)}>X</button>
        </div>
        {cart.map(el=>

             <div key={el.id} style={{display:"flex",gap:"30px",width:"100%"}}>
             
                     <Image
                     src={el.image}
                    width={50}
                    height={50}
                    alt='product'
                    /> 
                    <h4>title:{el.title}</h4>
                    <h4>quantity:{el.quantity}</h4>
        </div>
        )}
       
                   
        </div>
  )
}

export default Modal_order
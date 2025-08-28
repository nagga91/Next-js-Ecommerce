"use client"
import React, { createContext, useEffect, useReducer } from 'react'

export const Mycontext=createContext()

const reducer=(state,action)=>{
    switch (action.type) {
        case "ADDTOCART":
            const existProduct= state.cart.find(el=>el.id===action.payload.id)
            if(existProduct){
                return {...state,cart:state.cart.map(el=>
                    el.id===action.payload.id ? {...el,quantity:el.quantity+1} : el)}
            }
            else{
                     return {...state,cart:[...state.cart,action.payload]}
            }
           
        case "ClearCart":
            return {...state,cart:[]}
        case "RemovefromCart":
            return {...state,cart:state.cart.filter(el=>el.id!==action.payload.id)}
        case "CreateOrder":
            return {...state,orders:[...state.orders, action.payload]}
        case "GetProducts":
            return {...state,products:action.payload}
        case "ADDPRODUCT":
            return {...state,products:[...state.products,action.payload]}
        case "DELETEPRODUCT":
            return {...state, products: state.products.filter(el=>el.id!==action.payload.id)}
        case "EditProduct":
            return {...state,products: state.products.map(el=>el.id==action.payload.id ?

                action.payload.data :
                el
            )}
        case "GETUSERS":
            return {...state, users:action.payload}
        case "GETCURRENT":
            return {...state, connecteduser:action.payload}
        case "LOGOUT":
            localStorage.removeItem("connecteduser")
            return {...state,connecteduser:null}
        default:
            return state
    }
}


const ContextProvider = ({children}) => {

useEffect(()=>{
    const getproducts=async()=>{
        try {
            const response= await  fetch('https://fakestoreapi.com/products')
            const data=await response.json()
            dispatch({type:"GetProducts",payload:data})
        } catch (error) {
            console.log(error)
        }
    }
    const getusers=async()=>{
        try {
            const response=await fetch("http://localhost:3000/users")
                const data=await response.json()
                console.log("users",data)
                dispatch({type:"GETUSERS",payload:data})
        } catch (error) {
            console.log(error)
        }
        const user= localStorage.getItem("connecteduser")
         if(user){
        dispatch({type:"GETCURRENT",payload:JSON.parse(user)})
       }

    }
    getproducts()
    getusers()
},[])

    const [state,dispatch]=useReducer(reducer,{users:[], products:[],cart:[],orders:[
        {user:{name:"john",email:"john@gmail.com",phone:22222222,address:"Nigeria"},
        id:1,
        total:100,
        cart:[{id:5,title:"tshirt",price:100,quantity:1,image:"https://fakestoreapi.com/img/61pHAEJ4NML._AC_UX679_t.png"}]
    },
    {user:{name:"john",email:"john@gmail.com",phone:22222222,address:"Nigeria"},
        id:2,
        total:100,
        cart:[{id:3,title:"tshirt",price:100,quantity:1,image:"https://fakestoreapi.com/img/61pHAEJ4NML._AC_UX679_t.png"}]
    },
    {user:{name:"john",email:"john@gmail.com",phone:22222222,address:"Nigeria"},
        id:3,
        total:100,
        cart:[{id:4,title:"tshirt",price:100,quantity:1,image:"https://fakestoreapi.com/img/61pHAEJ4NML._AC_UX679_t.png"}]
    }
    ],
    connecteduser:null
})

  return (
    <Mycontext.Provider value={{state,dispatch}}>
        {children}
    </Mycontext.Provider>
  )
}

export default ContextProvider
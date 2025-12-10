import React from 'react'
import { useParams } from 'react-router-dom'
import { products } from '../utils/api'
import { Link } from 'react-router-dom'


export default function Buynow() {
    const {id}=useParams();
const product= products.find((product)=>product._id===id)
if(!product){
    return <div>Product not found</div>
}
  return (
    <div>
        <img src={product.image} width="250"/>
        <h3><b>{product.name}</b></h3>
        <p>{product.price}</p>
        <p>Order Has Been placed</p>
    </div>
  )
}

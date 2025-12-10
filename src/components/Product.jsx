import React from 'react'
import { useParams } from 'react-router-dom'
import { products } from '../utils/api'
import { Link } from 'react-router-dom'
import Buynow from './Buynow'

export default function Product() {
    const {id}=useParams();
const product= products.find((product)=>product._id===id)
if(!product){
    return <div>Product not found</div>
}
  return (
    <div>
        <img src={product.image} width="250"/>
        <h3><b>{product.name}</b></h3>
        <h4>{product.description}</h4>
        <p>{product.price}</p>
        <Link to={`/buynow/${product._id}`}><button>Buy Now</button></Link>
    </div>
  )
}

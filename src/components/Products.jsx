import React from 'react'
import {products} from "../utils/api"
import {Link} from "react-router-dom"
export default function Products({setCart,cart}) {
  const addToCart=(product)=>{
    setCart([...cart,product]);
  }
  return (
    <div>
        <h2>All Products</h2>
        {products.map((product)=>{
          return(
            <div key={product.id}>
                <img src={product.image} alt={product.name} width="150"/>
                <h3><b>{product.name}</b></h3>
                <h4>{product.description}</h4>
                <p>{product.price}</p>
                <Link to={`/product/${product._id}`}>View Product</Link>
                <button onClick={()=>addToCart(product)}>Add to Cart</button>
            </div>
          )
        })}
    </div>
  )
}

import React from 'react'

export default function Cart({cart}) {
    const removeFromCart=(id)=>{
        setCart(cart.filter(item=>item._id!==id));
    }
  return (
    <div>
        <h2>Cart</h2>
        {cart.length===0 && <p>No items</p>}
        {cart.map(item=>(
            <div key={item._id} style={{marginBottom: 20}}>
                <h3><b>{item.name}</b></h3>
                <p>{item.price}</p>
                <button onClick={()=>removeFromCart(item._id)}>Remove</button>
            </div>
        ))}
    </div>
  )
}

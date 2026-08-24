import React, { useState } from 'react'
import { pizzaData } from '../data/pizzaData'
import PizzaCart from '../component/PizzaCart'
import { useCart } from '../contexts/CartContext'
function OrderPizza() {
  
  // const handleAddToCart=(pizza)=>{
  //   setCart((prev)=>[...prev,pizza]);
  // }
  const {addToCart}=useCart()
  
  return (
    <div className="bg-gray-50 min-h-screen p-6 box-border">
      <div className="grid grid-cols-2 bg-white border border-gray-200 max-w-[900px] mx-auto rounded-md">
        {pizzaData.map((pizza) => (
          <PizzaCart key={pizza.id} pizza={pizza} onAddToCart={addToCart} />
        ))}
      </div>
    </div>
  );
}

export default OrderPizza
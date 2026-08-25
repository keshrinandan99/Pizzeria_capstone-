import React, { useState, useEffect } from 'react'
import PizzaCart from '../component/PizzaCart'
import { useCart } from '../contexts/CartContext'
import { fetchProducts } from '../services/api'

function OrderPizza() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { addToCart } = useCart()

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const response = await fetchProducts()
        setProducts(response.data)
      } catch (err) {
        console.error('Failed to fetch products:', err)
        setError('Failed to load pizzas. Please try again.')
      } finally {
        setLoading(false)
      }
    }
    loadProducts()
  }, [])

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen p-6 box-border flex items-center justify-center">
        <p className="text-gray-500">Loading pizzas...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-gray-50 min-h-screen p-6 box-border flex items-center justify-center">
        <p className="text-red-500">{error}</p>
      </div>
    )
  }

  return (
    <div className="bg-gray-50 min-h-screen p-6 box-border">
      <div className="grid grid-cols-2 bg-white border border-gray-200 max-w-[900px] mx-auto rounded-md">
        {products.map((pizza) => (
          <PizzaCart key={pizza._id} pizza={pizza} onAddToCart={addToCart} />
        ))}
      </div>
    </div>
  )
}

export default OrderPizza
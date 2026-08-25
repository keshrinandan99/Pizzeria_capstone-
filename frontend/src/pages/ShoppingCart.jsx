import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "../contexts/CartContext";
import { useState } from "react";
import UserModal from "../component/UserModal";
import toast from 'react-hot-toast';
import { createOrder } from '../services/api';

export default function ShoppingCart() {
  const { cart, updateQuantity, removeFromCart, clearCart, ingredients, ingredientsTotal } = useCart();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const subTotal = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );
  const total = subTotal + ingredientsTotal;

  const handlePlaceOrder = async (customer) => {
    setIsPlacingOrder(true);
    try {
      const order = {
        customer,
        items: cart.map((item) => ({
          pizzaId: item._id || item.id,
          name: item.name,
          price: Number(item.price),
          quantity: item.quantity,
        })),
        ingredients: ingredients.map((ingredient) => ({
          ingredientId: ingredient._id || ingredient.id,
          name: ingredient.name || ingredient.tname,
          price: Number(ingredient.price),
          quantity: 1,
        })),
        ingredientsTotal,
        total,
      };

      await createOrder(order);
      toast.success("Order has been placed successfully!");
      console.log("Orders placed for: ",order);
      
      setIsModalOpen(false);
      clearCart();
    } catch (err) {
      console.error('Failed to place order:', err);
      toast.error("Failed to place order. Please try again.");
    } finally {
      setIsPlacingOrder(false);
    }
  };

  const handlePay = () => {
    if (cart.length === 0) {
      toast.error("Your Cart is empty.");
      return;
    }
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-3">
        
        <div className="overflow-hidden rounded-lg border border-gray-200 bg-white md:col-span-2">
          <div className="border-b border-gray-200 bg-gray-50 px-6 py-4 flex justify-center -center">
            <h2 className="text-lg font-bold text-gray-900">My Cart</h2>
          </div>

          <div className="divide-y divide-gray-100 px-6">
            {cart.length === 0 ? (
              <p className="py-10 text-center text-sm text-gray-400">
                Your cart is empty.
              </p>
            ) : (
              cart.map((item) => (
                <div key={item._id || item.id} className="flex items-center gap-4 py-5">
                  
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-16 flex-shrink-0 rounded-md object-cover"
                  />

                
                  <span
                    className={`flex h-4 w-4 flex-shrink-0 items-center justify-center border ${
                      item.type === "veg" ? "border-green-600" : "border-red-600"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        item.type === "veg" ? "bg-green-600" : "bg-red-600"
                      }`}
                    />
                  </span>

                  <div className="min-w-[120px] flex-1">
                    <p className="font-medium text-gray-900">{item.name}</p>
                    <p className="text-sm text-gray-400">₹{item.price}</p>
                  </div>

                  <div className="flex items-center overflow-hidden rounded-md border border-gray-300">
                    <button
                      onClick={() => updateQuantity(item._id || item.id, -1)}
                      className="flex h-8 w-8 items-center justify-center bg-slate-500 text-white transition-colors hover:bg-slate-600"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="flex h-8 w-8 items-center justify-center text-sm text-gray-700">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item._id || item.id, 1)}
                      className="flex h-8 w-8 items-center justify-center bg-slate-500 text-white transition-colors hover:bg-slate-600"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  
                  <p className="w-20 flex-shrink-0 text-right font-semibold text-gray-900">
                    ₹{(Number(item.price) * item.quantity).toFixed(2)}
                  </p>

                
                  <button
                    onClick={() => removeFromCart(item._id || item.id)}
                    className="flex-shrink-0 text-red-500 transition-colors hover:text-red-600"
                    aria-label="Remove item"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="flex justify-end border-t border-gray-100 px-6 py-4">
            <p className="text-gray-700">
              Sub Total :{" "}
              <span className="font-semibold text-gray-900">
                ₹{subTotal.toFixed(2)}
              </span>
            </p>
          </div>
        </div>

        
        <div className="flex flex-col flex-center align-center">
          <div className="overflow-hidden rounded-lg border border-gray-200 bg-white ">
            <div className="border-b border-gray-200 bg-gray-50 px-6 py-4 flex items-center justify-center">
              <h2 className="text-sm font-semibold text-gray-900">
                Total amount
              </h2>
            </div>

            <div className="space-y-4 px-6 py-5">
              <div className="flex items-center justify-between text-gray-700">
                <span>Pizza</span>
                <span>₹{subTotal.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-gray-700">
                <span className="flex items-center gap-1">
                  Ingredients
                </span>
                <span>₹{ingredientsTotal.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-gray-200 px-6 py-4">
              <span className="text-lg font-semibold text-gray-900">Total :</span>
              <span className="text-lg font-semibold text-gray-900">
                ₹{total.toFixed(2)}
              </span>
            </div>
          </div>

          <div className="mt-4 flex gap-3">
            <button
              className="flex-1 rounded-md bg-amber-400 py-3 font-semibold text-gray-900 transition-colors hover:bg-amber-500 disabled:opacity-50"
              onClick={handlePay}
              disabled={isPlacingOrder}
            >
              {isPlacingOrder ? 'Placing Order...' : 'Pay'}
            </button>
            <button
              onClick={clearCart}
              className="flex-1 rounded-md bg-gray-900 py-3 font-semibold text-white transition-colors hover:bg-gray-800"
            >
              Clear
            </button>
          </div>
        </div>
      </div>
      {isModalOpen && (
        <UserModal
          onSubmit={handlePlaceOrder}
          onCancel={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
}
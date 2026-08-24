import React, { useState,useMemo } from 'react'
import { toppingsData } from '../data/toppingsData'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'
function BuildYourPizza() {
  const [flags,setFlags]=useState({})
  const [confirmedTotal,setConfirmTotal]=useState(null)
  const {setIngredientsTotal,setIngredients}=useCart();
  const navigate=useNavigate();
  const getTotal=()=>{
    const selectedIngredients = toppingsData.filter(
    (topping) => flags[topping.id]
  );
    setIngredients(selectedIngredients);
  setIngredientsTotal(liveTotal);
  navigate("/shoppingcart")
   
  }
  const checkUncheck=(e,toppings)=>{
    setFlags((prev)=>({
      ...prev,
      [toppings.id]:e.target.checked
    }))

  }
const liveTotal = useMemo(
  () =>
    toppingsData.reduce(
      (sum, t) => sum + (flags[t.id] ? t.price : 0),
      0
    ),
  [flags, toppingsData]
);
  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-6">
      <div className="flex items-center gap-4">
        
      </div>
 
      <p className="text-center text-gray-600 mt-3 mb-6">
        Make your own Pizza by choosing Toppings and Ingredients from Below
      </p>
 
      <div className="overflow-hidden rounded-lg border-2 border-gray-300">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-800 text-white text-left text-sm uppercase tracking-wide">
              <th className="p-3 w-24"></th>
              <th className="p-3">Topping</th>
              <th className="p-3 text-center w-28">Add</th>
            </tr>
          </thead>
          <tbody>
            {toppingsData.map((t) => (
              <tr
                key={t.id}
                className="odd:bg-white even:bg-gray-100 border-t border-gray-200"
              >
                <td className="p-3">
                  <div className="w-16 h-16 flex items-center justify-center text-4xl bg-white rounded-md border border-gray-200">
                    <img src={t.image} alt={t.name}/>
                  </div>
                </td>
                <td className="p-3">
                  <b className="text-gray-800">
                    {t.tname} &nbsp; ₹{t.price}
                  </b>
                </td>
                <td className="p-3">
                  <div className="flex items-center justify-center gap-2">
                    <input
                      type="checkbox"
                      autoComplete="off"
                      checked={!!flags[t.id]}
                      onChange={(e) => checkUncheck(e, t)}
                      className="w-5 h-5 accent-gray-900 cursor-pointer"
                    />
                    <label className="text-sm text-yellow-500">Add</label>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
 
      <div className="flex flex-wrap items-center justify-between mt-6 gap-4">
        <button
          type="button"
          onClick={getTotal}
          className='"w-full rounded-md bg-amber-400 px-3 py-2 text-sm font-semibold text-gray-900 transition-colors hover:bg-amber-500"'
        >
         Confirm Selections
        </button>
 
        <h6 className="text-base font-bold text-gray-800">
          Total Price: ₹{confirmedTotal !== null ? confirmedTotal : liveTotal}
        </h6>
      </div>
    </div>
  )
}

export default BuildYourPizza
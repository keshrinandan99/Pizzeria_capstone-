import React from 'react'

function PizzaCart({ pizza, onAddToCart }) {
  return (
    <article className="flex h-full flex-col gap-4 border-b border-gray-200 p-5 sm:flex-row sm:justify-between ">
      <div className="min-w-0 flex-1">
        <div className="mb-2 flex items-start gap-2">
          <span
            className={`mt-1 flex h-4 w-4 flex-shrink-0 items-center justify-center border ${
              pizza.type === "veg" ? "border-green-600" : "border-red-600"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                pizza.type === "veg" ? "bg-green-600" : "bg-red-600"
              }`}
            />
          </span>
          <h3 className="m-0 text-base font-semibold capitalize text-gray-900">
          {pizza.name}
          </h3>
        </div>
        <p className="m-0 mb-3 text-sm leading-snug text-gray-400">
          {pizza.description}
        </p>
        <p className="m-0 mb-2 text-sm leading-snug text-gray-700">
          <span className="font-semibold text-gray-900">Ingredients: </span>
          {pizza.ingredients.map((i) => i.iname).join(", ")}
        </p>
        <p className="m-0 text-sm leading-snug text-gray-700">
          <span className="font-semibold text-gray-900">Toppings: </span>
          {pizza.topping.map((t) => t.tname).join(", ")}
        </p>
      </div>
 
      <div className="flex w-full shrink-0 flex-col items-center sm:w-32">
        <img
          src={pizza.image}
          alt={pizza.name}
          className="h-24 w-full rounded-md border border-gray-200 object-cover"
        />
        <p className="m-0 my-2 text-sm font-semibold text-gray-900">
          ₹{Number(pizza.price).toFixed(2)}
        </p>
        <button
          type="button"
          className="w-full rounded-md bg-amber-400 px-3 py-2 text-sm font-semibold text-gray-900 transition-colors hover:bg-amber-500"
          onClick={() => onAddToCart(pizza)}
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
}

export default PizzaCart
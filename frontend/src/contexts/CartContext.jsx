import { createContext, useContext, useState } from "react"

const CartContext=createContext(null)
export const CartProvider=({children})=>{
    const [cart,setCart]=useState([]);
    const [ingredientsTotal,setIngredientsTotal]=useState(0);
    const [ingredients, setIngredients] = useState([]);

    const addToCart=(pizza)=>{
        setCart((prev)=>{
            const existingPizza = prev.find((item) => (item._id === pizza._id || item.id === pizza.id));

            if (existingPizza) {
                return prev.map((item) =>
                    (item._id === pizza._id || item.id === pizza.id)
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [...prev, { ...pizza, quantity: 1 }];
        });
    }
    const updateQuantity=(id, delta)=>{
        setCart((prev)=>prev
            .map((item) => (item._id === id || item.id === id)
                ? { ...item, quantity: item.quantity + delta }
                : item
            )
            .filter((item) => item.quantity > 0)
        );
    }
    const removeFromCart=(id)=>{
        setCart((prev)=>prev.filter((item)=>(item._id !== id && item.id !== id)))
    }
    const clearCart=()=>{
        setCart([]);
         setIngredients([]);
        setIngredientsTotal(0);
    }
    return(
        <CartContext.Provider value={{cart,addToCart,updateQuantity,removeFromCart,clearCart,ingredientsTotal,ingredients,setIngredients,setIngredientsTotal}}>
            {children}
        </CartContext.Provider>
    )
}


export const useCart=()=>{
    const context=useContext(CartContext);
      if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
    return context;
}

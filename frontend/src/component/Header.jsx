import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import PizzeriaLogo from '../assets/PizzeriaLogo.png'
import {ShoppingCart} from 'lucide-react'
import { useCart } from '../contexts/CartContext'
function Header() {
  const navigate = useNavigate();
    const handleNavigation=()=>{
    navigate('/shoppingcart')
    }
    const {cart}=useCart();
  return (
    <nav className='bg-black flex w-full h-20 items-center px-6 '>
    <div className='flex items-center gap-3' >
       <NavLink
    to="/"
    className={({ isActive }) =>
      `text-2xl text-decoration-none font-bold ${
        isActive
          ? "!text-yellow-400"
          : "!text-gray-500 hover:!text-yellow-400"
      }`
    }
  >
    Pizzeria
  </NavLink>
        <img src={PizzeriaLogo} className="w-18 h-15"alt='logo'/>

    </div>
   <div className="flex items-center gap-12 ml-12">

  <NavLink
    to="/orderpizza"
    className={({ isActive }) =>
      `text-decoration-none font-medium ${
        isActive
          ? "!text-yellow-400"
          : "!text-gray-500 hover:!text-yellow-400"
      }`
    }
  >
    <span className="text-lg">Order Pizza</span>
  </NavLink>

  <NavLink
    to="/buildyourpizza"
    className={({ isActive }) =>
      `text-decoration-none font-medium ${
        isActive
          ? "!text-yellow-400"
          : "!text-gray-500 hover:!text-yellow-400"
      }`
    }
  >
      <span className="text-lg">Build Your Pizza</span>
  </NavLink>

</div>
        <div className='ml-auto'>
       <button type="button" className="btn btn-warning  " style={{color:"white"}} onClick={(handleNavigation)}>
      <span className="relative flex items-center gap-2">
        <ShoppingCart />
        <span className="font-medium">Shopping Cart</span>

        {cart.length > 0 && (
          <span className="absolute -top-3 -right-3 flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-[11px] leading-none text-white">
            <span className="font-bold">{cart.length}</span>
          </span>
        )}
      </span>
          
        
       </button>
       </div>
    </nav>
  )
}

export default Header
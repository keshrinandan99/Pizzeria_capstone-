import { BrowserRouter, Route, Router, Routes } from "react-router-dom"
import Header from "./component/Header"
import './index.css'
import "bootstrap/dist/css/bootstrap.min.css";
import Footer from "./component/Footer";
import Home from "./pages/Home";
import BuildYourPizza from "./pages/BuildYourPizza";

import OrderPizza from "./pages/OrderPizza";
import { CartProvider } from "./contexts/CartContext.jsx";
import ShoppingCart from "./pages/ShoppingCart.jsx";
import { Toaster } from "react-hot-toast";
function App() {
  

  return (
    

    
    <BrowserRouter>
      <CartProvider>
        <Header/>
       
          <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/orderpizza" element={<OrderPizza  />}/>
            <Route path="/buildyourpizza" element={<BuildYourPizza/>}/>
            <Route path="/shoppingcart" element={<ShoppingCart/>}/>
          </Routes>
        
        <Footer/>
        <Toaster position="top-center" />
        </CartProvider>
     
    </BrowserRouter>
    
    
  )
}

export default App

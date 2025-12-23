
import { Routes , Route} from "react-router";
import HomePage from "./pages/Homepage.jsx";
import Cart from "./pages/Cart.jsx"
import Header from "./components/Header.jsx";
import {useState } from "react";
import Listings from "./listings.jsx";
import Tab from "./Tab.jsx";
import { CartContext } from "./cart.js";

function App(){
  const [cart , setCart] = useState([{
    id: 1, name: "Cool Sneaker", price: "$50", image: "./src/images/image01.jpg"},
  ]);
  const cartItems = cart.length;



  return(
    <>
      <CartContext.Provider value={{cart,setCart}}>
        <Header cartItems={cartItems} />
        <Routes>
          <Route path="/" element={<HomePage/>} />
          <Route path="cart" element={<Cart/>} />
      </Routes>
      </CartContext.Provider>
    </>
  );

}

export default App
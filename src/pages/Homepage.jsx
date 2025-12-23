import Header from "../components/Header.jsx"
import Footer from "../components/Footer.jsx"
import Listings from "../listings.jsx";
import { useContext } from "react";
import { CartContext } from "../cart.js";

function HomePage() {
    const {cart, setCart} = useContext(CartContext)
    return(
        <>
        
        <div className="main-container">
            <p>{cart.name}</p>
            <Listings />
            <Footer />
        </div>
        </>
    );
}


export default HomePage
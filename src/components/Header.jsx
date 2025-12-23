import logo from "../assets/mobile-logo.png"
import { CartContext } from "../cart"
import "./Header.css"
import { useContext } from "react"

function Header(){
    const {cart,setCart} = useContext(CartContext);

    return(
        <div className="header">
            <div className="logo-container">
               <img src={logo} className="logo" />
            </div>
            <nav className="navbar">
                <a className="element" href="/">Home</a>
                <a className="element" href="/">Shop</a>
                <div className="container">
                    <a className="element-cart" href="/cart">Cart <span className="item-badge">{cart.length}</span> </a>                   
                </div>
                
            </nav>
        </div>
    )
}

export default Header
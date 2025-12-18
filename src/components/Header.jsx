import logo from "../assets/mobile-logo.png"
import "./Header.css"

function Header({cartItems}){
    return(
        <div className="header">
            <div className="logo-container">
               <img src={logo} className="logo" />
            </div>
            <nav className="navbar">
                <a className="element" href="/">Home</a>
                <a className="element" href="/">Shop</a>
                <div className="container">
                    <a className="element-cart" href="/cart">Cart <span className="item-badge">{cartItems}</span> </a>                   
                </div>
                
            </nav>
        </div>
    )
}

export default Header
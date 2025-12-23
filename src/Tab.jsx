import { useContext } from "react";
import { CartContext } from "./cart";

function Tab({n , p , i}){
    const {cart , setCart} = useContext(CartContext);

    function ATChandler(){
        const newid = cart.length + 1;
        const newitem = {
            id: newid,
            name: n,
            price: p,
            image: i
        };
        setCart((m) => ([...m , newitem]))
    }

    return(
        <div className="listing-parent">
            <div className="image-container">
                    <img src={i} className="image"/>
            </div>
            <div className="info">
                <p className="name">{n}</p>
                <p className="price">{p}</p>
            </div>    
            <div className="buy-buttons">

                <button onClick={ATChandler} className="addtocart">CART</button>
                <button className="buynow">BUY</button>
            
            </div>
        </div>
    );
}

export default Tab
import { useContext } from "react";
import { CartContext } from "./cart";

function Tab({name , price , image}){
    const {cart , setCart} = useContext(CartContext);

    function ATChandler(){
        const newid = cart.len + 1;
        const newitem = {
            id: {newid},
            name: {name},
            price: {price},
            image: {image}
        }
        setCart((m) => ([...m , newitem]))
    }

    return(
        <div className="listing-parent">
            <div className="image-container">
                    <img src={image} className="image"/>
            </div>
            <div className="info">
                <p className="name">{name}</p>
                <p className="price">{price}</p>
            </div>    
            <div className="buy-buttons">

                <button onClick={ATChandler} className="addtocart">CART</button>
                <button className="buynow">BUY</button>
            
            </div>
        </div>
    );
}

export default Tab
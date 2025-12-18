import Header from "../components/Header.jsx"
import Footer from "../components/Footer.jsx"
import Listings from "../listings.jsx";
import CartMain from "../components/CartMain.jsx"

function cart({cartItems}) {

    return(
        <>
        <div className="main-container">
            <CartMain />
            <Footer />
        </div>
        </>
    );
}


export default cart
import Header from "../components/Header.jsx"
import Footer from "../components/Footer.jsx"
import Listings from "../listings.jsx";

function HomePage({cartItems}) {
    return(
        <>
        <div className="main-container">
            <Listings />
            <Footer />
        </div>
        </>
    );
}


export default HomePage
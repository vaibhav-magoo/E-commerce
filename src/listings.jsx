import Tab from "./Tab";
import {products} from "./data";
import "./listing.css"

function Listings(){


return (
    <div className="listings-container">
      
      {products.map((m) => (
        <Tab 
          key={m.id} 
          n={m.name}
          p={m.price}
          i={m.image}
        />
      ))}
      
    </div>
  );
  
}

export default Listings
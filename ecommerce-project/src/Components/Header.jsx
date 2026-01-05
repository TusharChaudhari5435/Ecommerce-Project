import "./Header.css"
import {NavLink} from "react-router"
import TusharEcommerce from '../assets/images/tusharecommerce.png';
import SearchIcon from '../assets/images/icons/search-icon.png';
import CartIcon from '../assets/images/icons/cart-icon.png';
import MobileLogoWhite from '../assets/images/mobile-logo-white.png';
import { useState } from "react";
import {useNavigate,useSearchParams} from "react-router";
export function Header({Cart}){
  const navigate = useNavigate();
  const [searchParams]=useSearchParams();
  const searchText = searchParams.get("search");
 const [search, setSearch] = useState(searchText || '');

  let totalQuantity = 0;

  Cart.forEach((CartItem)=>{
     totalQuantity += CartItem.quantity;
  });


 
   function handleSearch(event){
    setSearch(event.target.value);
   
  }

  function searchProducts(){
    console.log("Searching for products:", search);
    setSearch("");
    navigate(`/?search=${search}`);
  }

  function handleKeyDown(event){
    if(event.key === 'Enter'){
      searchProducts();
      setSearch("");
    }
  }

  return(
      <>
          <div className="header">
    <div className="left-section">
      <NavLink to="/" className="header-link">
          <img className="logo"
            src={TusharEcommerce} />
          <img className="mobile-logo"
              src={MobileLogoWhite} />
        </NavLink>
      </div>

      <div className="middle-section">
        <input className="search-bar" type="text" placeholder="Search" value={search} onChange={handleSearch} onKeyDown={handleKeyDown}/>

        <button className="search-button" onClick={searchProducts}>
          <img className="search-icon" src={SearchIcon} />
        </button>
      </div>

      <div className="right-section">
        <NavLink className="orders-link header-link" to="/orders">

          <span className="orders-text">Orders</span>
        </NavLink>

        <NavLink className="cart-link header-link" to="/checkout">
          <img className="cart-icon" src={CartIcon} />
          <div className="cart-quantity">{totalQuantity}</div>
          <div className="cart-text">Cart</div>
        </NavLink>
      </div>
    </div>
    </>

    )
}
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Navbar.css";

function Navbar() {

  const { cart } = useContext(CartContext);

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <div className="navbar">
      <h2 className="logo">🍔 FoodApp</h2>

      <Link to="/cart" className="cart-btn">
        🛒 View Cart ({totalItems})
      </Link>
    </div>
  );
}

export default Navbar;
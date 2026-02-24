import axios from "axios";
import { useEffect, useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Menu.css";

function Menu() {

  const [menu, setMenu] = useState([]);

  const { cart, setCart } = useContext(CartContext);

  useEffect(() => {

    axios.get("http://localhost:5000/api/menu")
      .then(res => setMenu(res.data))
      .catch(err => console.log(err));

  }, []);

  const addToCart = (item) => {

    const existing = cart.find(
      i => i.menuId === item._id
    );

    let updatedCart;

    if (existing) {

      updatedCart = cart.map(i =>
        i.menuId === item._id
          ? { ...i, quantity: i.quantity + 1 }
          : i
      );

    } else {

      updatedCart = [

        ...cart,

        {
          menuId: item._id,
          name: item.name,
          price: item.price,
          image: item.image,
          quantity: 1
        }

      ];

    }

    setCart(updatedCart);

  };

  return (

    <div className="menu-container">

      <h1 className="menu-title">🍔 Food Menu</h1>

      <div className="menu-grid">

        {menu.map(item => (

          <div className="menu-card" key={item._id}>

            <img
              src={item.image}
              alt={item.name}
              className="menu-image"
            />

            <h3>{item.name}</h3>

            <p className="description">
              {item.description}
            </p>

            <p className="price">
              ₹{item.price}
            </p>

            <button
              className="add-btn"
              onClick={() => addToCart(item)}
            >
              Add to Cart
            </button>

          </div>

        ))}

      </div>

    </div>

  );
}

export default Menu;
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Cart() {

  const { cart, setCart } = useContext(CartContext);

  const navigate = useNavigate();

  const [showForm, setShowForm] = useState(false);

  const [delivery, setDelivery] = useState({
    name: "",
    address: "",
    phone: ""
  });

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // increase quantity
  const increaseQty = (menuId) => {

    const updatedCart = cart.map(item =>
      item.menuId === menuId
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );

    setCart(updatedCart);

  };

  // decrease quantity
  const decreaseQty = (menuId) => {

    const updatedCart = cart
      .map(item =>
        item.menuId === menuId
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter(item => item.quantity > 0);

    setCart(updatedCart);

  };

  // remove item
  const removeItem = (menuId) => {

    const updatedCart =
      cart.filter(item => item.menuId !== menuId);

    setCart(updatedCart);

  };

  // delivery form change
  const handleChange = (e) => {

    setDelivery({
      ...delivery,
      [e.target.name]: e.target.value
    });

  };

  const handlePlaceOrderClick = () => {

    if (cart.length === 0) {
      alert("Cart is empty");
      return;
    }

    setShowForm(true);

  };

  const submitOrder = async () => {

    if (!delivery.name || !delivery.address || !delivery.phone) {

      alert("Fill all delivery details");

      return;

    }

    const order = {

      customerName: delivery.name,
      address: delivery.address,
      phone: delivery.phone,

      items: cart.map(item => ({
        menuId: item.menuId,
        quantity: item.quantity
      }))

    };

    const res = await axios.post(
      "http://localhost:5000/api/order",
      order
    );

    setCart([]);

    navigate("/order/" + res.data._id);

  };

  return (

    <div style={{ padding: "20px" }}>

      <Link to="/">
        <button>← Back to Menu</button>
      </Link>

      <h1>Your Cart</h1>

      {cart.length === 0 ? (

        <h3>Cart is empty</h3>

      ) : (

        cart.map(item => (

          <div
            key={item.menuId}
            style={{
              border: "1px solid gray",
              padding: "15px",
              margin: "15px",
              borderRadius: "10px"
            }}
          >

            <h3>{item.name}</h3>

            <p>Price: ₹{item.price}</p>

            {/* Quantity controls */}
            <div>

              <button
                onClick={() =>
                  decreaseQty(item.menuId)
                }
              >
                −
              </button>

              <span style={{ margin: "10px" }}>
                {item.quantity}
              </span>

              <button
                onClick={() =>
                  increaseQty(item.menuId)
                }
              >
                +
              </button>

            </div>

            <p>
              Subtotal:
              ₹{item.price * item.quantity}
            </p>

            <button
              onClick={() =>
                removeItem(item.menuId)
              }
            >
              Remove
            </button>

          </div>

        ))

      )}

      <h2>Total: ₹{total}</h2>

      {!showForm && cart.length > 0 && (

        <button onClick={handlePlaceOrderClick}>
          Place Order
        </button>

      )}

      {showForm && (

        <div>

          <h2>Delivery Details</h2>

          <input
            name="name"
            placeholder="Name"
            onChange={handleChange}
          />

          <br /><br />

          <input
            name="address"
            placeholder="Address"
            onChange={handleChange}
          />

          <br /><br />

          <input
            name="phone"
            placeholder="Phone"
            onChange={handleChange}
          />

          <br /><br />

          <button onClick={submitOrder}>
            Confirm Order
          </button>

        </div>

      )}

    </div>

  );

}

export default Cart;
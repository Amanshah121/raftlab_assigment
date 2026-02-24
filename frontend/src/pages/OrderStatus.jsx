import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import io from "socket.io-client";

const socket = io("http://localhost:5000");

function OrderStatus() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [order, setOrder] = useState(null);

  useEffect(() => {

    // fetch order initially
    axios.get("http://localhost:5000/api/order/" + id)
      .then(res => setOrder(res.data));

    // listen for real-time updates
    socket.on("orderStatusUpdate", (updatedOrder) => {

      if (updatedOrder._id === id) {

        setOrder(updatedOrder);

      }

    });

    return () => {
      socket.off("orderStatusUpdate");
    };

  }, [id]);

  if (!order)
    return <h2>Loading...</h2>;

  return (

    <div style={{ padding: "20px", textAlign: "center" }}>

      <h1>Order Status</h1>

      <h2>{order.status}</h2>

      <div style={{ fontSize: "50px", margin: "20px" }}>

        {order.status === "Order Received" && "📦"}

        {order.status === "Preparing" && "👨‍🍳"}

        {order.status === "Out for Delivery" && "🚚"}

        {order.status === "Delivered" && "✅"}

      </div>

      {/* Show Back to Home button only when Delivered */}

      {order.status === "Delivered" && (

        <button
          onClick={() => navigate("/")}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            background: "#ff6b6b",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          Back to Home
        </button>

      )}

    </div>

  );

}

export default OrderStatus;
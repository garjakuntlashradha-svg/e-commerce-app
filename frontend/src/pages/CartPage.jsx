import { useContext } from "react";

import { useNavigate } from "react-router-dom";

import { CartContext } from "../context/CartContext";

function CartPage() {

  const navigate = useNavigate();

  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
  } = useContext(CartContext);

  const totalPrice = cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

  // EMPTY CART
  if (cart.length === 0) {

    return (

      <div
        style={{
          height: "80vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >

        <h1>Your Cart Is Empty 🛒</h1>

        <button
          onClick={() => navigate("/")}
          style={{
            padding: "15px 20px",
            background: "black",
            color: "white",
            border: "none",
            borderRadius: "10px",
            marginTop: "20px",
            cursor: "pointer",
          }}
        >
          Continue Shopping 🛍️
        </button>

      </div>

    );

  }

  return (

    <div
      style={{
        padding: "30px",
        minHeight: "100vh",
        background: "#f5f5f5",
      }}
    >

      <h1>Your Cart 🛒</h1>

      <h2>Total Items: {cart.length}</h2>

      <h2>Total Price: ₹ {totalPrice}</h2>

      <button
        onClick={() => navigate("/checkout")}
        style={{
          padding: "15px",
          background: "black",
          color: "white",
          border: "none",
          borderRadius: "10px",
          marginTop: "20px",
          cursor: "pointer",
        }}
      >
        Proceed To Checkout 💳
      </button>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >

        {cart.map((item) => (

          <div
            key={item._id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              borderRadius: "10px",
              background: "white",
            }}
          >

            <img
              src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
              alt={item.name}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
                borderRadius: "10px",
              }}
            />

            <h2>{item.name}</h2>

            <h3>₹ {item.price}</h3>

            <h3>Quantity: {item.quantity}</h3>

            <div
              style={{
                display: "flex",
                gap: "10px",
                marginTop: "10px",
              }}
            >

              <button
                onClick={() => decreaseQuantity(item._id)}
                style={{
                  padding: "10px",
                  background: "red",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                -
              </button>

              <button
                onClick={() => increaseQuantity(item._id)}
                style={{
                  padding: "10px",
                  background: "green",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                +
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>

  );
}

export default CartPage;
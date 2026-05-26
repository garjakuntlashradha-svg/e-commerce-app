import { useContext, useState, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { CartContext } from "../context/CartContext";

import { AuthContext } from "../context/AuthContext";

import { toast } from "react-toastify";

function CheckoutPage() {

  const navigate = useNavigate();

  const { cart, clearCart } = useContext(CartContext);

  const { user } = useContext(AuthContext);

  const [address, setAddress] = useState("");

  // REDIRECT IF NOT LOGGED IN
  useEffect(() => {

    if (!user) {

      navigate("/login");

    }

  }, [user, navigate]);

  // TOTAL PRICE
  const totalPrice = cart.reduce((total, item) => {

    return total + item.price * item.quantity;

  }, 0);

  // PLACE ORDER
  const handleOrder = () => {

    if (!address) {

      toast.error("Please Enter Address");

      return;

    }

    toast.success("Order Placed Successfully 🎉");

    clearCart();

    navigate("/success");

  };

  return (

    <div
      style={{
        padding: "30px",
        minHeight: "100vh",
        background: "#f5f5f5",
      }}
    >

      <div
        style={{
          background: "white",
          maxWidth: "600px",
          margin: "auto",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        }}
      >

        <h1>Checkout 💳</h1>

        <h2>Total Items: {cart.length}</h2>

        <h2>Total Price: ₹ {totalPrice}</h2>

        <textarea
          placeholder="Enter Delivery Address..."
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          style={{
            width: "100%",
            height: "120px",
            marginTop: "20px",
            padding: "10px",
            borderRadius: "10px",
            border: "1px solid #ccc",
            fontSize: "16px",
          }}
        />

        <button
          onClick={handleOrder}
          style={{
            width: "100%",
            padding: "15px",
            background: "black",
            color: "white",
            border: "none",
            borderRadius: "10px",
            marginTop: "20px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Place Order 🚀
        </button>

      </div>

    </div>

  );

}

export default CheckoutPage;
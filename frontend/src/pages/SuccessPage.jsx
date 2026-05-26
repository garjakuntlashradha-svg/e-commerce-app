import { useNavigate } from "react-router-dom";

function SuccessPage() {

  const navigate = useNavigate();

  return (

    <div
      style={{
        height: "90vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f5f5",
      }}
    >

      <h1
        style={{
          fontSize: "50px",
        }}
      >
        🎉
      </h1>

      <h1>Order Placed Successfully!</h1>

      <p
        style={{
          marginTop: "10px",
          fontSize: "18px",
        }}
      >
        Thank you for shopping with us ❤️
      </p>

      <button
        onClick={() => navigate("/")}
        style={{
          marginTop: "20px",
          padding: "15px 25px",
          background: "black",
          color: "white",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
          fontSize: "16px",
        }}
      >
        Continue Shopping 🛍️
      </button>

    </div>

  );
}

export default SuccessPage;
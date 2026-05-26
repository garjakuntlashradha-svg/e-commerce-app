import { useContext } from "react";

import { Link, useNavigate } from "react-router-dom";

import { CartContext } from "../context/CartContext";

import { AuthContext } from "../context/AuthContext";

function Navbar({ darkMode, setDarkMode }) {

  const navigate = useNavigate();

  const { cart } = useContext(CartContext);

  const { user, logout } = useContext(AuthContext);

  const handleLogout = () => {

    logout();

    navigate("/login");

  };

  return (

    <div
      style={{
        background: "black",
        color: "white",
        padding: "15px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >

      {/* LOGO */}
      <Link
        to="/"
        style={{
          color: "white",
          textDecoration: "none",
          fontSize: "35px",
          fontWeight: "bold",
        }}
      >
        ShopEasy 🛍️
      </Link>

      {/* NAV LINKS */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          alignItems: "center",
        }}
      >

        {/* PROFILE */}
        {user && (

          <Link
            to="/profile"
            style={{
              color: "white",
              textDecoration: "none",
              fontSize: "18px",
            }}
          >
            Profile 👤
          </Link>

        )}

        {/* LOGIN / SIGNUP */}
        {!user ? (

          <>

            <Link
              to="/login"
              style={{
                color: "white",
                textDecoration: "none",
                fontSize: "18px",
              }}
            >
              Login
            </Link>

            <Link
              to="/signup"
              style={{
                color: "white",
                textDecoration: "none",
                fontSize: "18px",
              }}
            >
              Signup
            </Link>

          </>

        ) : (

          <button
            onClick={handleLogout}
            style={{
              background: "red",
              color: "white",
              border: "none",
              padding: "10px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Logout
          </button>

        )}

        {/* CART */}
        <Link
          to="/cart"
          style={{
            color: "white",
            textDecoration: "none",
            fontSize: "18px",
          }}
        >
          Cart 🛒 ({cart.length})
        </Link>

        {/* DARK MODE */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          style={{
            padding: "10px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          {darkMode ? "☀️" : "🌙"}
        </button>

      </div>

    </div>

  );
}

export default Navbar;
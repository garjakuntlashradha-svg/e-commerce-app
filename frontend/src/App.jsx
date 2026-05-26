import { useState } from "react";

import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";

import ProductPage from "./pages/ProductPage";

import CartPage from "./pages/CartPage";

import CheckoutPage from "./pages/CheckoutPage";

import SuccessPage from "./pages/SuccessPage";

import LoginPage from "./pages/LoginPage";

import SignupPage from "./pages/SignupPage";

import ProfilePage from "./pages/ProfilePage";

function App() {

  const [darkMode, setDarkMode] = useState(false);

  return (

    <div
      style={{
        background: darkMode ? "#121212" : "#f5f5f5",
        color: darkMode ? "white" : "black",
        minHeight: "100vh",
      }}
    >

      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/product/:id"
          element={<ProductPage />}
        />

        <Route
          path="/cart"
          element={<CartPage />}
        />

        <Route
          path="/checkout"
          element={<CheckoutPage />}
        />

        <Route
          path="/success"
          element={<SuccessPage />}
        />

        <Route
          path="/login"
          element={<LoginPage />}
        />

        <Route
          path="/signup"
          element={<SignupPage />}
        />

        <Route
          path="/profile"
          element={<ProfilePage />}
        />

      </Routes>

    </div>

  );
}

export default App;
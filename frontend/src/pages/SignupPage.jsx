import { useState, useContext } from "react";

import { useNavigate } from "react-router-dom";

import { toast } from "react-toastify";

import { AuthContext } from "../context/AuthContext";

function SignupPage() {

  const navigate = useNavigate();

  const { login } = useContext(AuthContext);

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const handleSignup = (e) => {

    e.preventDefault();

    // CHECK FIELDS
    if (!name || !email || !password) {

      toast.error("Please fill all fields");

      return;

    }

    // LOGIN USER AFTER SIGNUP
    login(email);

    toast.success("Signup Successful 🎉");

    // REDIRECT TO HOME
    navigate("/");

  };

  return (

    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f5f5",
      }}
    >

      <form
        onSubmit={handleSignup}
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "15px",
          width: "350px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        }}
      >

        <h1>Signup 🚀</h1>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "20px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "15px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "15px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "20px",
            background: "black",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Signup
        </button>

      </form>

    </div>

  );
}

export default SignupPage;
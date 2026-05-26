import { useContext } from "react";

import { AuthContext } from "../context/AuthContext";

function ProfilePage() {

  const { user } = useContext(AuthContext);

  return (

    <div
      style={{
        minHeight: "100vh",
        background: "#f5f5f5",
        padding: "40px",
      }}
    >

      <div
        style={{
          maxWidth: "500px",
          margin: "auto",
          background: "white",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          textAlign: "center",
        }}
      >

        <h1>👤 My Profile</h1>

        <div
          style={{
            fontSize: "80px",
            marginTop: "20px",
          }}
        >
          👩
        </div>

        <h2
          style={{
            marginTop: "20px",
          }}
        >
          Welcome Back 🎉
        </h2>

        <p
          style={{
            marginTop: "10px",
            fontSize: "18px",
          }}
        >
          {user?.email}
        </p>

      </div>

    </div>

  );
}

export default ProfilePage;
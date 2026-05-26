import { createContext, useState } from "react";

export const AuthContext = createContext();

function AuthProvider({ children }) {

  const [user, setUser] = useState(
    localStorage.getItem("user")
      ? JSON.parse(localStorage.getItem("user"))
      : null
  );

  // LOGIN
  const login = (email) => {

    const userData = { email };

    setUser(userData);

    localStorage.setItem(
      "user",
      JSON.stringify(userData)
    );

  };

  // LOGOUT
  const logout = () => {

    setUser(null);

    localStorage.removeItem("user");

  };

  return (

    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
      }}
    >

      {children}

    </AuthContext.Provider>

  );
}

export default AuthProvider;
import { useState, useEffect } from "react";
import { AuthContext } from "./AuthContext";
import api from "../api/axios";

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    const username = localStorage.getItem("username");
    if (token && role) {
      setUser({ username, role, token });
    }
    setLoading(false);
  }, []);

  const login = async (username, password) => {
   
   console.log(username)
    const response = await api.post("/auth/login", { username, password });
     console.log(response, password)
    const { accessToken, role, username: returnedUsername } = response.data;

    localStorage.setItem("token", accessToken);
    localStorage.setItem("role", role);
    localStorage.setItem("username", returnedUsername);

    setUser({ username: returnedUsername , role, token: accessToken});

    return role;
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

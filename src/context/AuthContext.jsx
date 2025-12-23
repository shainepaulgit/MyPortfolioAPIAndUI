import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode"; // ✅ fixed import

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

const parseToken = (token) => {
  if (!token) return null;
  try {
    const decoded = jwtDecode(token);
    return {
      id: decoded.id,
      name: decoded.name,
      email: decoded.email,
      roles: Array.isArray(decoded.role) ? decoded.role : [decoded.role],
    };
  } catch (err) {
    console.error("JWT decode error:", err);
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();

  // Check both storages for token
  const storedToken =
    localStorage.getItem("token") || sessionStorage.getItem("token");

  const [token, setToken] = useState(storedToken);
  const [user, setUser] = useState(() => parseToken(storedToken));

  const login = (jwtToken, returnUrl = "/", rememberMe) => {
    if (!jwtToken) return;

    const storage = rememberMe ? localStorage : sessionStorage;

    storage.setItem("token", jwtToken);
    localStorage.setItem("authStorage", rememberMe ? "local" : "session");

    // remove token from the other storage
    (rememberMe ? sessionStorage : localStorage).removeItem("token");

    setToken(jwtToken);
    setUser(parseToken(jwtToken));
    navigate(returnUrl);
  };

  const logout = () => {
    localStorage.removeItem("token");
    sessionStorage.removeItem("token");
    localStorage.removeItem("authStorage");
    setToken(null);
    setUser(null);
    navigate("/login");
  };

  return (
    <AuthContext.Provider value={{ token, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

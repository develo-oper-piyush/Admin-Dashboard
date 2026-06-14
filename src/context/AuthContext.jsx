import { createContext, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("volunteerToken"));
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("volunteerUser");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  function saveSession(data) {
    localStorage.setItem("volunteerToken", data.token);
    localStorage.setItem("volunteerUser", JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
  }

  function logout() {
    localStorage.removeItem("volunteerToken");
    localStorage.removeItem("volunteerUser");
    setToken(null);
    setUser(null);
  }

  const value = useMemo(() => ({ token, user, saveSession, logout }), [token, user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}

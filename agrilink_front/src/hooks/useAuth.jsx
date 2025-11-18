import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [producer, setProducer] = useState(null);

  // Charger user + producer depuis localStorage
  useEffect(() => {
    const u = localStorage.getItem("user");
    const p = localStorage.getItem("producer");

    if (u) setUser(JSON.parse(u));
    if (p) setProducer(JSON.parse(p));
  }, []);

  // Login : enregistre + met à jour l'état
  const login = (userData, producerData = null) => {
    localStorage.setItem("user", JSON.stringify(userData));

    if (producerData)
      localStorage.setItem("producer", JSON.stringify(producerData));

    setUser(userData);
    setProducer(producerData);
  };

  // Logout
  const logout = () => {
    localStorage.clear();
    setUser(null);
    setProducer(null);
  };

  return (
    <AuthContext.Provider value={{ user, producer, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

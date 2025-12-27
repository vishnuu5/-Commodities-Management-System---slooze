import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("user_session");
    if (savedUser) setUser(JSON.parse(savedUser));
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email === "manager@slooze.com" && password === "manager#1234") {
          const userData = { email, role: "Manager", name: "Indra Maulana" };
          setUser(userData);
          localStorage.setItem("user_session", JSON.stringify(userData));
          resolve(userData);
        } else if (
          email === "keeper@slooze.com" &&
          password === "keeper#1234"
        ) {
          const userData = { email, role: "Store Keeper", name: "Store Admin" };
          setUser(userData);
          localStorage.setItem("user_session", JSON.stringify(userData));
          resolve(userData);
        } else {
          reject("Invalid credentials");
        }
      }, 1000);
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user_session");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

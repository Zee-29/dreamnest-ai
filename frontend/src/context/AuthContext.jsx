import { createContext, useContext, useState, useEffect } from "react";
import { authService } from "../services";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On first load, restore session from localStorage and verify the token is still valid
  useEffect(() => {
    const init = async () => {
      const savedUser = localStorage.getItem("dreamnest_user");
      const token = localStorage.getItem("dreamnest_token");

      if (savedUser && token) {
        setUser(JSON.parse(savedUser));
        try {
          const res = await authService.getMe();
          setUser(res.data);
        } catch (err) {
          // token expired/invalid — interceptor already cleared storage
          setUser(null);
        }
      }
      setLoading(false);
    };
    init();
  }, []);

  const login = async (email, password) => {
    const res = await authService.login({ email, password });
    localStorage.setItem("dreamnest_token", res.data.token);
    localStorage.setItem("dreamnest_user", JSON.stringify(res.data));
    setUser(res.data);
    return res.data;
  };

  const register = async (name, email, password, role) => {
    const res = await authService.register({ name, email, password, role });
    localStorage.setItem("dreamnest_token", res.data.token);
    localStorage.setItem("dreamnest_user", JSON.stringify(res.data));
    setUser(res.data);
    return res.data;
  };

  const logout = () => {
    localStorage.removeItem("dreamnest_token");
    localStorage.removeItem("dreamnest_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
};

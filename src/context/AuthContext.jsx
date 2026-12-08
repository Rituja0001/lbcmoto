import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { API_BASE_URL } from "../utils/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("lbc_customer_token") || "");
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("lbc_customer_user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [orders, setOrders] = useState([]);
  const [loadingProfile, setLoadingProfile] = useState(false);

  const saveSession = (nextToken, nextUser) => {
    setToken(nextToken);
    setUser(nextUser);
    localStorage.setItem("lbc_customer_token", nextToken);
    localStorage.setItem("lbc_customer_user", JSON.stringify(nextUser));
  };

  const logout = () => {
    setToken("");
    setUser(null);
    setOrders([]);
    localStorage.removeItem("lbc_customer_token");
    localStorage.removeItem("lbc_customer_user");
  };

  const refreshProfile = useCallback(async (overrideToken) => {
    const activeToken = overrideToken || token;
    if (!activeToken) return;
    setLoadingProfile(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/customer/profile/`, {
        headers: { Authorization: `Token ${activeToken}` },
      });
      if (res.ok) {
        const data = await res.json();
        if (data.user) {
          setUser(data.user);
          localStorage.setItem("lbc_customer_user", JSON.stringify(data.user));
        }
        if (Array.isArray(data.orders)) setOrders(data.orders);
      } else if (res.status === 401) {
        logout();
      }
    } catch {
      // ignore network error
    } finally {
      setLoadingProfile(false);
    }
  }, [token]);

  useEffect(() => {
    if (token) refreshProfile(token);
  }, [token, refreshProfile]);

  const login = async (email, password) => {
    const res = await fetch(`${API_BASE_URL}/api/customer/login/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Invalid email or password");
    saveSession(data.token, data.user);
    await refreshProfile(data.token);
    return data.user;
  };

  const register = async (payload) => {
    const res = await fetch(`${API_BASE_URL}/api/customer/register/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Registration failed");
    saveSession(data.token, data.user);
    await refreshProfile(data.token);
    return data.user;
  };

  const updateProfile = async (payload) => {
    const res = await fetch(`${API_BASE_URL}/api/customer/profile/`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${token}`,
      },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Update failed");
    setUser(data.user);
    localStorage.setItem("lbc_customer_user", JSON.stringify(data.user));
    return data.user;
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        orders,
        loadingProfile,
        login,
        register,
        logout,
        refreshProfile,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

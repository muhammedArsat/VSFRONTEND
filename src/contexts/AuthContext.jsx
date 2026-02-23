import { createContext, useContext, useEffect, useState } from "react";
import { loginApi, meApi } from "../features/auth/api/auth.api";
import { getToken, setToken, clearToken } from "../utils/storage";

const AuthContext = createContext(null);

const DUMMY_USER = {
  id: 1,
  name: "Vertex Admin",
  email: "admin@vertex.com",
  role: "DEPARTMENT_ADMIN",
  departmentId: 1,
};

export const AuthProvider = ({ children }) => {
  const USE_DUMMY_AUTH = true;
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // =========================
  // LOGIN
  // =========================
  const login = async (payload) => {
    const res = await loginApi(payload);

    // expected backend response:
    // { token, user }
    const { token, user } = res.data;

    setToken(token);
    setUser(user);

    return user;
  };

  // =========================
  // LOGOUT
  // =========================
  const logout = () => {
    clearToken();
    setUser(null);
  };

  // =========================
  // LOAD USER (refresh safe)
  // =========================
const loadUser = async () => {
  try {
    // ===== DUMMY MODE =====
    if (USE_DUMMY_AUTH) {
      setUser(DUMMY_USER);
      setLoading(false);
      return;
    }

    // ===== REAL AUTH =====
    const token = getToken();

    if (!token) {
      setLoading(false);
      return;
    }

    const res = await meApi();
    setUser(res.data);
  } catch (error) {
    clearToken();
    setUser(null);
  } finally {
    setLoading(false);
  }
};

  // =========================
  // INIT
  // =========================
  useEffect(() => {
    loadUser();
  }, []);

  const value = {
    user,
    loading,
    login,
    logout,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// =========================
// CUSTOM HOOK
// =========================
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};
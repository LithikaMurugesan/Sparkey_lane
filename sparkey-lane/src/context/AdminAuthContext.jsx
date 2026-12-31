import { useEffect, useState } from "react";

import AdminAuthContext from "./AdminAuthContext";

import {
  getCurrentAdmin,
  loginAdmin,
  logoutAdmin,
} from "../services/authService";

function AdminAuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const restoreSession = async () => {
      try {
        const currentAdmin = await getCurrentAdmin();
        setAdmin(currentAdmin);
      } catch {
        setAdmin(null);
      } finally {
        setLoading(false);
      }
    };

    restoreSession();
  }, []);

  const login = async (email, password) => {
    const loggedInAdmin = await loginAdmin(email, password);
    setAdmin(loggedInAdmin);
    return loggedInAdmin;
  };

  const logout = async () => {
    await logoutAdmin();
    setAdmin(null);
  };

  return (
    <AdminAuthContext.Provider
      value={{ admin, loading, login, logout }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export default AdminAuthProvider;
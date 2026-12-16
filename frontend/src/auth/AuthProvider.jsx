import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import * as auth from "../services/auth.js";

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    if (status !== "loading") return;
    const controller = new AbortController();
    auth.getCurrentUser(controller.signal).then(current => {
      if (controller.signal.aborted) return;
      setUser(current);
      setStatus("ready");
    }).catch(() => {
      if (!controller.signal.aborted) setStatus("failed");
    });
    return () => controller.abort();
  }, [status]);

  async function login(credentials) {
    setUser(await auth.login(credentials));
  }

  async function register(details) {
    setUser(await auth.register(details));
  }

  async function logout() {
    await auth.logout();
    setUser(null);
  }

  const value = {
    user, status, login, register, logout,
    retry: () => setStatus("loading"),
    isAuthenticated: Boolean(user),
    isAdmin: Boolean(user?.is_staff || user?.is_superuser),
    isOrganiser: Boolean(user?.organiser_profile),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

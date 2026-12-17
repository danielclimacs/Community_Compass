import { useState } from "react";
import { AuthContext } from "./AuthContext";

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const value = {
    user,
    startDemo: () => setUser({ email: "member@example.com" }),
    logout: () => setUser(null),
    isAuthenticated: Boolean(user),
    isAdmin: false,
    isOrganiser: false,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

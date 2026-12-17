import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function RequireAuth({ role, children }) {
  const { isAuthenticated, isAdmin, isOrganiser } = useAuth();
  const { pathname, search, hash } = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: pathname + search + hash }} />;
  }
  if ((role === "admin" && !isAdmin) || (role === "organiser" && !isOrganiser)) {
    return <Navigate to="/" replace />;
  }
  return children;
}

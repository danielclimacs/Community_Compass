import { Link, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function RequireAuth({ role, children }) {
  const { status, retry, isAuthenticated, isAdmin, isOrganiser } = useAuth();
  const { pathname, search, hash } = useLocation();

  if (status === "loading") return <p role="status">Checking your session…</p>;
  if (status === "failed") {
    return (
      <div className="page-container" role="alert">
        Couldn’t check your session. <button onClick={retry}>Try again</button>{" "}
        <Link to="/">Back to homepage</Link>
      </div>
    );
  }
  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: pathname + search + hash }} />;
  }
  if ((role === "admin" && !isAdmin) || (role === "organiser" && !isOrganiser)) {
    return <Navigate to="/" replace />;
  }
  return children;
}

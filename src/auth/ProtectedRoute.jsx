import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ roles }) => {
  const { token, user } = useAuth();
  const { pathname } = useLocation();

  if (!token) {
    return <Navigate to={`/login?returnUrl=${encodeURIComponent(pathname)}`} replace />;
  }

  if (roles && !roles.some((r) => user?.roles?.includes(r))) {
    return <Navigate to="/access-denied" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;

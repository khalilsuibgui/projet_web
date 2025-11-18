import { Navigate } from "react-router-dom";
import {useAuth} from "../hooks/useAuth";

export default function PrivateRoute({ children, requiredRole }) {
  const { user } = useAuth();

  // Pas connecté
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Mauvais rôle
  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return children;
}

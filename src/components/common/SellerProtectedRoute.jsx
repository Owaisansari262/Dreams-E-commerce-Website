import { Navigate } from "react-router-dom";
import { useSellerAuth } from "../../context/SellerAuthContext";

export default function SellerProtectedRoute({ children }) {
  const { isSellerAuthenticated } = useSellerAuth();
  if (!isSellerAuthenticated) {
    return <Navigate to="/seller/login" replace />;
  }
  return children;
}

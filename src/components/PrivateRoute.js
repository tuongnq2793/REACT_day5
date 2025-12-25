import { Navigate } from "react-router-dom";
import { isLogin } from "./auth";

function PrivateRoute({ children }) {
  if (!isLogin()) {
    return <Navigate to="/login" />;
  }
  return children;
}

export default PrivateRoute;

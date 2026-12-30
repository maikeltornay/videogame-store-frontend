import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

//get the component
const ProtectedRoute = ({ children }) => {
  //checking the token
  const token = useSelector((state) => state.auth.token);
  //if token we go to the component if not go to login
  return token ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;

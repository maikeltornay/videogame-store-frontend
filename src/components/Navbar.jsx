import { Link } from "react-router-dom";
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../core/redux/actions/authActions";

//link structure of the navbar
const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  //getting user
  const user = useSelector((state) => state.auth.user);
  const handleLogout = async (e) => {
    //delete user and token at the browser
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    dispatch(logout());
    navigate("/login");
  };
  //always show Home,store and Contact || if we have user we show profile, if not show login and register
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/store">Store</Link>
      <Link to="/contact">Contact</Link>
      {user ? (
        <div>
          <Link to="/profile">Profile</Link>
          <button onClick={handleLogout}>Logout</button>
        </div>
      ) : (
        <div>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

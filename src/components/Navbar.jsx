import { Link } from "react-router-dom";
import React from "react";

//link structure of the navbar
const Navbar = () => {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/store">Store</Link>
      <Link to="/login">Login</Link>
      <Link to="/register">Register</Link>
      <Link to="/profile">Profile</Link>
      <Link to="/contact">Contact</Link>
    </nav>
  );
};

export default Navbar;

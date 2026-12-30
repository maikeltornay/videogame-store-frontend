import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../core/redux/actions/authActions";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");//to save and show errors 

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); //cleaning previous errors
    try {
      const response = await fetch("http://localhost:4000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();

      //if server send error we say to the user there is a problem with credentials
      if (!response.ok) {
        setError(data.message || "Invalid credentials");
        return;
      }
      //if everything's ok we save token and user, use login function with data and go to store
      if (response.ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        dispatch(loginSuccess(data));
        navigate("/store");
      }
    } catch (error) {
      setError("Server conection problem");
    }
  };
  return <>
  <h1>Login</h1>
   {error&&<p>{error}</p>} {/*if we have a previous error we will see it*/}
   <form onSubmit={handleSubmit}>
    <input required type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
    <input required type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)}/>

    <button type="submit">Login</button>
    <Link to="/register">Don't have an acount? Register</Link>
   </form>
  
  </>
};

export default Login;

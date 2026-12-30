import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(""); //to save and show errors while registering

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); //cleaning previous errors
    try {
      const response = await fetch("http://localhost:4000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password }),
      });
      const data = await response.json();

      //if server send error we catch it and stop de function
      if (!response.ok) {
        setError(data.message || "Error registering user");
        return;
      }
      // if everything's ok we go to login
      if (response.ok) {
        navigate("/login");
      }
    } catch (error) {
      setError("Server conection problem");
    }
  };

  return <>
  <h1>Register</h1>
    {error&&<p>{error}</p>} {/*if we have a previous error we will see it*/}
  <form onSubmit={handleSubmit}>
  <input required type="text" placeholder="Username" value={username} onChange={(e)=>setUsername(e.target.value)}/>
  <input required type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
  <input required type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)}/>

  <button type="submit">Register</button>
  <Link to="/login">Already have an acount? Login</Link>
  </form>

  
  
  </>
};

export default Register;

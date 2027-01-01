import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateUser } from "../core/redux/actions/authActions";

const Profile = () => {
  const dispatch = useDispatch();
  const { user, token } = useSelector((state) => state.auth);

  const [username, setUsername] = useState(user?.username || "");
  const [avatar, setAvatar] = useState(user?.avatar || "");
  const [password, setPassword] = useState("");
  //for save message and errors
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    //cleaning message and error
    setMessage("");
    setError("");
    const updates = { username, avatar };
    //if we had password we add it
    if (password) {
      updates.password = password;
    }
    try {
      const response = await fetch("http://localhost:4000/api/auth/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(updates),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.message || "Error updating profile");
        return;
      }
      // if everything's ok we updated user,and send a message
      if (response.ok) {
        localStorage.setItem("user", JSON.stringify(data.user));
        dispatch(updateUser(data.user));
        setPassword("");
        setMessage("Profile updated successfully");
      }
    } catch (error) {
      setError("Server conection problem");
    }
  };

  return (
    <>
      <h1>My Profile</h1>
      <div>
        <img src={user?.avatar} alt="Avatar" width={"150"} />
        <p>{user?.username}</p>
        <p>{user?.email}</p>
      </div>
      {/*if we had message or error we'll show */}
      {message&&<p>{message}</p>}
      {error&&<p>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Username" value={username} onChange={(e)=>setUsername(e.target.value)} />
        <input type="text" placeholder="Avatar URL" value={avatar} onChange={(e)=>setAvatar(e.target.value)} />
        <input type="password" placeholder="New password(keep blank for didn't change it)" value={password} onChange={(e)=>setPassword(e.target.value)} />
          <button type="submit">Update profile</button>
      </form>
    </>
  );
};

export default Profile;

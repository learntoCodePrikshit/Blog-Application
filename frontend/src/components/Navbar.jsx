import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import UserContext from "../UserContext";
import { useContext } from "react";

function Navbar() {

    const {user} = useContext(UserContext);
    const {logout} = useContext(UserContext);
  return (
    <nav className="navbar">
      <h2 className="logo">BlogApp</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>


        {user && <Link to="/dashboard">Dashboard</Link>}

        {!user ? <Link to="/login">Login</Link>
        : <button onClick={logout}>Logout</button>}



        <Link to="/register">Register</Link>
      </div>
    </nav>
  );
}

export default Navbar;
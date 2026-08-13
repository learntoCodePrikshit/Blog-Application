import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import UserContext from "../UserContext";
import { useContext } from "react";

function Login() {
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  });

  const { login } = useContext(UserContext);

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:3000/user/login",
        loginData
      );

      alert(response.data.message);
      login(response.data.user);
      localStorage.setItem("token", response.data.token);
      console.log(response)
      navigate("/");
    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
      console.log(error);
    }
  };

  return (
    <div>
      <Navbar/>
 <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Welcome Back</h2>
        <p style={styles.subText}>Login to continue</p>

        <form onSubmit={handleLogin} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={loginData.email}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={loginData.password}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          <button type="submit" style={styles.button}>
            Login
          </button>
        </form>

        <p style={styles.footerText}>
          Don&apos;t have an account?{" "}
          <Link to="/" style={styles.link}>
            Register
          </Link>
        </p>
      </div>
    </div>


    </div>

   
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    fontFamily: "Arial, sans-serif"
  },

  card: {
    width: "380px",
    backgroundColor: "#ffffff",
    padding: "35px",
    borderRadius: "18px",
    boxShadow: "0 15px 35px rgba(0, 0, 0, 0.2)",
    textAlign: "center"
  },

  heading: {
    fontSize: "30px",
    marginBottom: "8px",
    color: "#333"
  },

  subText: {
    color: "#777",
    marginBottom: "30px"
  },

  form: {
    width: "100%"
  },

  inputGroup: {
    textAlign: "left",
    marginBottom: "18px"
  },

  label: {
    display: "block",
    marginBottom: "7px",
    fontSize: "14px",
    color: "#444",
    fontWeight: "bold"
  },

  input: {
    width: "100%",
    padding: "13px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "15px",
    outline: "none",
    boxSizing: "border-box"
  },

  button: {
    width: "100%",
    padding: "14px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#667eea",
    color: "white",
    fontSize: "17px",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "10px"
  },

  footerText: {
    marginTop: "22px",
    color: "#555"
  },

  link: {
    color: "#667eea",
    fontWeight: "bold",
    textDecoration: "none"
  }
};

export default Login;
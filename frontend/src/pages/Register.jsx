import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function Register() {

  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // axios.post('http://localhost:3000/user/register', formData)
    //   .then((res)=> {
    //     alert(res.data.message);
    //     console.log(res);
    //     // const response = await axios.post("http://localhost:5000/user/register", formData);

    //   // alert(response.data.message);

    //   })
    //   .catch((err) => {
    //     console.log(err);
    //     alert(err.response.data);
    //   });

    try {
      const response = await axios.post("http://localhost:3000/user/register", formData);

      alert(response.data.message);
      console.log(response);
      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed");
      console.log(error);
    }

  };

  return (

    <div> 

    <Navbar/>
<div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f2f2f2"
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          width: "350px",
          padding: "30px",
          backgroundColor: "white",
          borderRadius: "10px",
          boxShadow: "0px 0px 10px rgba(0,0,0,0.2)",
          display: "flex",
          flexDirection: "column",
          gap: "15px"
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#333"
          }}
        >
          Register
        </h1>

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
          style={{
            padding: "10px",
            fontSize: "16px",
            borderRadius: "5px",
            border: "1px solid gray"
          }}
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
          style={{
            padding: "10px",
            fontSize: "16px",
            borderRadius: "5px",
            border: "1px solid gray"
          }}
        />

        <input
          type="number"
          name="age"
          placeholder="Enter Age"
          value={formData.age}
          onChange={handleChange}
          style={{
            padding: "10px",
            fontSize: "16px",
            borderRadius: "5px",
            border: "1px solid gray"
          }}
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
          style={{
            padding: "10px",
            fontSize: "16px",
            borderRadius: "5px",
            border: "1px solid gray"
          }}
        />

        <button
          type="submit"
          style={{
            padding: "12px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "5px",
            fontSize: "16px",
            cursor: "pointer"
          }}
        >
          Register
        </button>
      </form>
    </div>



    </div>



    
  );
}

export default Register;
import React, { useEffect, useState } from "react";
import "./UserDashboard.css";
import Navbar from "../components/Navbar";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";


function UserDashboard() {


  const navigate = useNavigate();

  const [blogs, setBlogs] = useState([]);

  let token = localStorage.getItem("token");

  let header = {
    Authorization: "Bearer "+token
  }


  useEffect(() => {
    axios.get("http://localhost:3000/blog/myblogs", {
      headers: header
    }
    ).then((response) => {
      setBlogs(response.data);
    }).catch((error) => {
      console.log(error);
    });
  }, []);



  const handleCreateBlog = () => {
    alert("Create blog button clicked");
  };

  const handleUpdateBlog = (blog) => {
    navigate(`/update-blog/`,{state : blog});
  };

  const handleDeleteBlog = (id) => {
    axios.delete(`http://localhost:3000/blog/delete?id=${id}`,
    {headers:header})
    const filteredBlogs = blogs.filter((blog) => blog._id !== id);
    setBlogs(filteredBlogs);
  };

  return (
    <div>
      <Navbar />
      <div className="dashboard">
        <div className="dashboard-header">
          <h1>User Dashboard</h1>

          {/* <button className="create-btn" onClick={handleCreateBlog}>
          Create Blog
        </button> */}
          <Link to="/create-blog">
            Create Blog
          </Link>
        </div>

        <div className="blogs-container">
          {blogs.map((blog) => (
            <div className="blog-card" key={blog.id}>
              <h2>{blog.title}</h2>
              <img src={blog.image} alt={blog.title} />
              <p className="author">By {blog.author}</p>
              <p>{blog.content}</p>

              <div className="card-buttons">
                <button
                  className="update-btn"
                  onClick={() => handleUpdateBlog(blog)}
                >
                  Update
                </button>

                <button
                  className="delete-btn"
                  onClick={() => handleDeleteBlog(blog._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>


    </div>
  );
}

export default UserDashboard;
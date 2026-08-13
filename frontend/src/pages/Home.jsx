import React from "react";
import "./Home.css";
import Navbar from "../components/Navbar";
import UserContext from "../UserContext";
import { useContext } from "react";
import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";

function Home() {
  // const blogs = [
  //   {
  //     id: 1,
  //     title: "Learn MERN Stack",
  //     image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
  //     content:
  //       "MERN stack is a powerful technology stack used to build full-stack web applications using MongoDB, Express, React and Node.js.",
  //     author: "Prikshit Sharma",
  //   },
  //   {
  //     id: 2,
  //     title: "Why React is Popular",
  //     image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee",
  //     content:
  //       "React makes it easy to build reusable UI components and manage data efficiently in modern web applications.",
  //     author: "Rahul Verma",
  //   },
  //   {
  //     id: 3,
  //     title: "Introduction to MongoDB",
  //     image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31",
  //     content:
  //       "MongoDB is a NoSQL database that stores data in flexible JSON-like documents, making it useful for modern applications.",
  //     author: "Ankit Kumar",
  //   },
  //   {
  //     id: 4,
  //     title: "Node.js Backend Basics",
  //     image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
  //     content:
  //       "Node.js allows developers to run JavaScript on the server side and create fast backend APIs.",
  //     author: "Aman Singh",
  //   },
  // ];

  const [blogs,setBlogs] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/blog/").then((response) => {
      setBlogs(response.data);  
    }).catch((error) => {
      console.log(error);
    });
  }, []);



  const { user } = useContext(UserContext);
   const userName = user?.data?.name || user?.name|| user?.user.name
  return (
    <div>
      <Navbar />
      <div className="home-page">
        {userName && <h2>Welcome, {userName}!</h2>}
        <section className="hero-section">
          <h1>Welcome to BlogApp</h1>
          <p>Read latest blogs on web development, programming and technology.</p>
          <button>Explore Blogs</button>
        </section>

        <section className="blog-section">
          <h2>Latest Blogs</h2>

          <div className="blog-container">
            {blogs.map((blog) => (
              <div className="blog-card" key={blog.id}>
                <img src={blog.image} alt={blog.title} />

                <div className="blog-content">
                  <h3>{blog.title}</h3>
                  <p>{blog.content}</p>

                  <div className="blog-footer">
                    <span>By {blog.author}</span>
                    <button>Read More</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

    </div>




  );
}

export default Home;
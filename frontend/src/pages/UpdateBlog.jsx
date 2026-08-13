import React, { useState } from "react";
import axios from "axios";
import "./CreateBlog.css";
import Navbar from "../components/Navbar";
import { useLocation } from "react-router-dom";

function UpdateBlog() {

    const {state} = useLocation();
    console.log(state)
    const [formData, setFormData] = useState({
        title: state.title || "",
        image: state.image || "",
        content: state.content || "",
        author: state.author || "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        let token = localStorage.getItem("token")
        let header = {
            Authorization: `Bearer ${token}`
        }
        try {
            const response = await axios.put(
                "http://localhost:3000/blog/update?id="+state._id,
                formData, { headers: header }
            );

            alert("Blog updated successfully");
            console.log(response);

            //   setFormData({
            //     title: "",
            //     image: "",
            //     content: "",
            //     author: "",
            //   });
        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Something went wrong");
        }
    };

    return (
        <div>
            <Navbar />
            <div className="create-blog-page">
                <form className="create-blog-form" onSubmit={handleSubmit}>
                    <h1>Update Blog</h1>

                    <input
                        type="text"
                        name="title"
                        placeholder="Enter blog title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="image"
                        placeholder="Enter image URL"
                        value={formData.image}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        name="content"
                        placeholder="Enter blog content"
                        value={formData.content}
                        onChange={handleChange}
                        required
                    ></textarea>

                    <input
                        type="text"
                        name="author"
                        placeholder="Enter author name"
                        value={formData.author}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit">Update Blog</button>
                </form>
            </div>

        </div>
    );
}

export default UpdateBlog;
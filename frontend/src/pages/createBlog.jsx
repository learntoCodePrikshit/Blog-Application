import React, { useState } from "react";
import axios from "axios";
import "./CreateBlog.css";
import Navbar from "../components/Navbar";

function CreateBlog() {

    const [imageFile, setImageFile] = useState(null);


    const [formData, setFormData] = useState({
        title: "",
        // image: "",
        content: "",
        author: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };


    const handleSubmit = async (e) => {

        e.preventDefault();

        let data = new FormData();
        data.append("title", formData.title);
        data.append("image", imageFile);
        data.append("content", formData.content);
        data.append("author", formData.author);



        let token = localStorage.getItem("token")
        let header = {
            Authorization: `Bearer ${token}`
        }
        try {
            const response = await axios.post(
                "http://localhost:3000/blog/add",
                data, { headers: header }
            );

            alert("Blog created successfully");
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
                    <h1>Create Blog</h1>

                    <input
                        type="text"
                        name="title"
                        placeholder="Enter blog title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="file"
                        name="image"
                        // placeholder="Enter image URL"
                        // value={formData.image}
                        onChange={(e) => setImageFile(e.target.files[0])}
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

                    <button type="submit">Create Blog</button>
                </form>
            </div>

        </div>
    );
}

export default CreateBlog;
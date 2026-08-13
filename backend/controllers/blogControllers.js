const blog = require('../models/BlogModel');

const jwt = require('jsonwebtoken');

const cloudinary = require('../config/cloudinary');

const fs=require('fs');

const getAllBlogs = async (req, res) => {
    let data = await blog.find();
    res.send(data);
}

const getMyBlogs = async (req, res) => {
    try {
        let userId = req.userId;
        let data = await blog.find({ userId });
        res.send(data);
    }
    catch (error) {
        res.status(500).send('Server error: ' + error.message);
    }       
}

const createBlog = async (req, res) => {
    try {

        let result = await cloudinary.uploader.upload(req.file.path);

        fs.unlinkSync(req.file.path);


        let data = req.body;
        // console.log(data);
        let userId = req.userId;
        let existingBlog = await blog.findOne({ title: data.title });
        if (existingBlog) {
            return res.send('This blog has already been added');
        }
        let newBlog = await blog.create({...data,userId,image: result.url});
        res.send(newBlog);
    }
    catch (error) {
        res.status(500).send('Server error: ' + error.message);
    }

}
const updateBlog = async (req, res) => {

    try {
        let id = req.query.id;
        let data = req.body;
        let updatedBlog = await blog.findByIdAndUpdate(id, data, { returnDocument: 'after' });
        res.send(updatedBlog);
    }
    catch (error) {
        res.status(500).send('Server error: ' + error.message);
    }
}
const deleteBlog = async (req, res) => {

    try {
        let id = req.query.id;
        await blog.findByIdAndDelete(id);
        res.send('Blog deleted successfully');

    }
    catch (error) {
        res.status(500).send('Server error: ' + error.message);
    }   
}
module.exports = { getAllBlogs, createBlog, updateBlog, deleteBlog,getMyBlogs};
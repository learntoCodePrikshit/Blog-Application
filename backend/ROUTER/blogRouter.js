const express = require('express');
const Router = express.Router();
// const blogModel = require('../models/blogModel');
const { getAllBlogs, createBlog, deleteBlog, updateBlog, getMyBlogs } = require('../controllers/blogControllers');
const checkLogin = require('../middlewares/checkLogin');

const multer  = require('multer')


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads')
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, file.originalname)
  }
})

const upload = multer({ storage: storage })


// public routes
Router.get("/", getAllBlogs);


// private routes
Router.get("/myblogs", checkLogin,getMyBlogs);

Router.post("/add", checkLogin,upload.single('image'),createBlog);

Router.put("/update", checkLogin, updateBlog);

Router.delete("/delete", checkLogin, deleteBlog);

module.exports = Router;
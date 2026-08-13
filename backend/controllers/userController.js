const userModel = require('../models/userModel');
const { validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');

const jwt = require('jsonwebtoken');

const getUsers = async (req, res) => {
  let data = await userModel.find();
  // res.send(data);
  res.status(200).json({
    message: "All users fetched successfully",
    data: data
  });
}


const verifyUser = async (req, res) => {
  let header = req.headers.authorization;
  if (!header) {
    return res.status(401).json({
      message: "No header provided"
    });
  }
    let token = header.split(" ")[1];
    if (!token) {
      return res.status(401).json({
        message: "No token provided"
      });
    }
    try {
      let { id } = jwt.verify(token, 'thisisyoursecretkey');
      let user = await userModel.findById(id);
      if (!user) {
        return res.status(404).json({
          message: "User not found"
        });
      }
      return res.status(200).json({
        message: "User verified successfully",
        user: user
      });
    } catch (error) {
      return res.status(401).json({
        message: "Invalid token"
      });
    }
}




  const registerUser = async (req, res) => {
    try {
      const results = validationResult(req);

      const errors = results.array();

      if (errors.length > 0) {
        const errMessages = errors.map((er) => er.msg);

        return res.status(400).json({
          message: errMessages,
        });
      }

      const data = req.body;

      const existingUser = await userModel.findOne({ email: data.email });

      if (existingUser) {
        return res.status(400).json({
          message: "User with this email already exists",
        });
      }

      const newUser = await userModel.create(data);

      return res.status(201).json({
        message: "User registered successfully",
        user: newUser,
      });

    } catch (error) {
      return res.status(500).json({
        message: "Server error",
        error: error.message,
      });
    }
  };




  const loginUser = async (req, res) => {
    let data = req.body;
    let existingUser = await userModel.findOne({ email: data.email });

    if (!existingUser) {
      return res.status(400).send('User with this email does not exist');
    }

    // Here you would typically verify the password
    if (existingUser.password !== data.password) {
      return res.status(400).send('Incorrect password');
    }

    let token = jwt.sign({ id: existingUser._id }, 'thisisyoursecretkey');

    return res.status(201).json({
      message: "User logged in successfully",
      user: existingUser,
      token: token
    });
  }

  const updateUser = async (req, res) => {
    let id = req.query.id;

    if (!id) {
      return res.status(400).json({
        message: "Id is required"
      });
    }
    // let id=req.body.id;
    const Data = req.body;
    let updatedUser = await userModel.findByIdAndUpdate(id, Data, { returnDocument: 'after' });
    res.send(updatedUser);
  }

  const deleteUser = async (req, res) => {

    let id = req.query.id;
    let deletedUser = await userModel.findByIdAndDelete(id);
    if (!deletedUser) {
      return res.status(404).send('User not found');
    }
    res.send("user deleted successfully");


  }

  module.exports = {
    getUsers,
    registerUser,
    loginUser,
    updateUser,
    deleteUser,
    verifyUser
  }
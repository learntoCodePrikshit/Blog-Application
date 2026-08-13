const express = require('express');
const Router = express.Router();
const { getUsers, registerUser, updateUser, deleteUser, loginUser } = require('../controllers/userController');

const validator=require('../middlewares/validator');
const {verifyUser}=require('../controllers/userController');

Router.get('/', getUsers);

Router.post('/register',validator, registerUser);

Router.get('/verifyToken', verifyUser); 

Router.post('/login', loginUser);

Router.put('/update', updateUser);

Router.delete('/delete',deleteUser );





module.exports = Router;
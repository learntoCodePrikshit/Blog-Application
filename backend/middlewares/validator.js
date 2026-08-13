const {body} = require('express-validator');
let validator=[
body('name').notEmpty().withMessage('Name is required').isLength({min:3,max:15}).withMessage("Name   should be between 3 to 15 characters"),
    body('email').notEmpty().withMessage('Email is required').isEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required').isStrongPassword().withMessage('Password must contain at least 8 characters, 1 uppercase, 1 lowercase, 1 number and 1 symbol')
]

module.exports=validator;
const fs=require('fs');
let homePage=fs.readFileSync("home.html","utf-8");
let aboutPage=fs.readFileSync("about.html","utf-8");
let contactPage=fs.readFileSync("Contact.html","utf-8");
const userRouter=require('./ROUTER/userRouter.js');
const blogRouter=require('./ROUTER/blogRouter.js');
const mongoose=require('mongoose');
const express=require('express');
const cors=require('cors');



function firstMiddleware(req,res,next){
    console.log('First Middleware');
    next();
}

function secondMiddleware(req,res,next){
    console.log('Second Middleware');
    next();
}

// app.use(firstMiddleware);

const app=express();

app.use(cors());

// Important middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static('public'));

app.get('/',(req,res)=>{
    res.send(homePage);
});

app.get('/about',(req,res)=>{
    res.send(aboutPage);
});

app.get('/contact',(req,res)=>{
    res.send(contactPage);
});

app.use('/user',userRouter);
app.use('/blog',blogRouter);

mongoose.connect('mongodb://localhost:27017/10JUNE').then(()=>{
    console.log('Connected to MongoDB database.');
     console.log(
        "MongoDB Port:",
        mongoose.connection.port
    );
    console.log(
        "MongoDB Host:",
        mongoose.connection.host
    );
    console.log(
        "MongoDB Name:",
        mongoose.connection.name
    );
})
.catch((err)=>{
    console.log('Error connecting to MongoDB',err);
})             


const PORT = 3000;

app.listen(PORT,()=>{
    console.log('Backend server is running on port',PORT);
})
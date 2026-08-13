const mongoose=require('mongoose');

const blogSchema=new mongoose.Schema({ 
    title:{
        type:String,
        required:true,
    },
    image:{
        type:String,
        required:true,
    },
    
    content:{
        type:String,
        required:true,
    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
    },
    author:{
        type:String,
        required:true,
    }
},{timestamps:true});

const BlogModel = mongoose.models.Blog || mongoose.model('Blog', blogSchema);

module.exports=BlogModel;
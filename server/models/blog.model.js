import mongoose from "mongoose";

const Blog = mongoose.Schema({
    title:{
        type:String,
        require:true
    },
    content:{
        type:String,
        require:true
    },
    subTitle:{
        type:String,
        require:true
    },
    ref:{
        type:String
    },
    createdAt:{
        type:Date,
        default:Date.now()
    }
})

export default mongoose.model("blog",Blog)
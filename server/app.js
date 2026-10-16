import express from "express"
import dotenv from "dotenv"
dotenv.config()
import bodyParser from "body-parser"
import mongoose from "mongoose"

const port = process.env.PORT || 3000

const app = express();

app.use("/",(req,res,next)=>{
    res.send("<h3>Hello hi</h3>")
})

// DATA BASE CONNECTION

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("DB Connected");

    } catch (error) {
        console.log(error);

    }
}

connectDB().then(() => {
    app.listen(port, () => {
        console.log(`This server is running on ${port}`);

    })
}).catch((err)=>{
    console.log(err);
    
})

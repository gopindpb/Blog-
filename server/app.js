import express from "express"
import dotenv from "dotenv"
dotenv.config()
import authRoute from "./Routes/authRoute.js"
import blogRoute from "./Routes/blogRoute.js"
import userRoute from "./Routes/userRoute.js"
import mongoose from "mongoose"
import dns from "dns"
dns.setServers(["8.8.8.8", "8.8.4.4"]);
const port = process.env.PORT || 3000
const app = express();


app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//Auth Route
app.use('/api/v1/auth',authRoute)

// Blog Route
app.use('/api/v1/blog',blogRoute)

// User Route
app.use('/api/v1/user',userRoute)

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

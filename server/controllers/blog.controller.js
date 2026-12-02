import mongoose from "mongoose"
import blogModel from "../models/blog.model.js"
import userModel from "../models/user.model.js"

export const createBlog = async (req, res, next) => {
    try {
        const { title, subTitle, content, poster } = req.body

        const userId = req.userId

        let UserDetails = await userModel.findById(userId)

        if (!UserDetails) {
            return res.status(401).json({ message: "User not found", suceses: false })
        }
        let blog = new blogModel({
            title,
            subTitle,
            content,
            poster,
            user: {
                id: userId,
                name: UserDetails.name
            }
        })

        await blog.save()
        return res.status(200).json({ message: "Blog created successfully", success: true, data: blog })

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server issue", success: false })


    }

}

export const getAllBlogs = async (req, res, next) => {
    try {
        let blogs = await blogModel.find()

        res.status(200).json({ message: "All Blogs fetched", success: true, data: blogs })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Server issue", success: false })

    }
}

export const getSingleBlog = async (req, res, next) => {
    try {
        const blogId = req.params.id
        if (!mongoose.Types.ObjectId.isValid(blogId)) {
            return res.status(401).json({ message: "Invalid Id", suceses: false })
        }
        const blog = await blogModel.find({ _id: blogId })
        return res.status(200).json({ message: "Blog fetched", suceses: true, blog })

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "server issue", success: false })
    }
}

export const getByTitle = async (req, res, next) => {
    try {
        const title = req.params.title

        const blogs = await blogModel.find({ title })

        if(blogs.length===0){
            return res.status(401).json({ message: "No blog found", success: false })
        }

        return res.status(200).json({ message: "Blog fetched", success: true ,blogs})

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "server issue", success: false })
    }
}
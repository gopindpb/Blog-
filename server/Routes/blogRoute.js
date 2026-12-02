import express from "express"
import { createBlog, getAllBlogs, getByTitle, getSingleBlog } from "../controllers/blog.controller.js"
import { authentication } from "../auth/verifyToken.js"
const route = express.Router()

//  http://localhost:2000/api/v1/blog/createblog
route.post('/createblog',authentication,createBlog)

//  http://localhost:2000/api/v1/blog/getallblogs
route.get('/getallblogs',getAllBlogs)

//  http://localhost:2000/api/v1/blog/getsingleblog/:id
route.get('/getsingleblog/:id',getSingleBlog)

//  http://localhost:2000/api/v1/blog/getbytitle/:title
route.get('/getbytitle/:title',getByTitle)


export default route
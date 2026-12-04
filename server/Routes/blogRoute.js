import express from "express"
import { createBlog, deleteBlog, editBlog, getAllBlogs, getByTitle, getSingleBlog } from "../controllers/blog.controller.js"
import { authentication, restrict } from "../auth/verifyToken.js"
const route = express.Router()

//  http://localhost:2000/api/v1/blog/createblog
route.post('/createblog',authentication,restrict(["user"]),createBlog)

//  http://localhost:2000/api/v1/blog/getallblogs
route.get('/getallblogs',getAllBlogs)

//  http://localhost:2000/api/v1/blog/getsingleblog/:id
route.get('/getsingleblog/:id',getSingleBlog)

//  http://localhost:2000/api/v1/blog/getbytitle/:title
route.get('/getbytitle/:title',getByTitle)

//  http://localhost:2000/api/v1/blog/editBlog/:id
route.put('/editblog/:id',authentication,restrict(["user"]),editBlog)

//  http://localhost:2000/api/v1/blog/editBlog/:id
route.delete('/deleteblog/:id',authentication,restrict(["user","admin"]),deleteBlog)


export default route
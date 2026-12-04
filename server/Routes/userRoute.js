import express from "express"
import { deleteUser, editUser, getAllUsers, getProfile  } from "../controllers/user.controller.js"
import { authentication, restrict } from "../auth/verifyToken.js"

const route = express.Router()

// http://localhost:2000/api/v1/user/getallusers
route.get('/getallusers',authentication,restrict(["admin"]),getAllUsers)


// http://localhost:2000/api/v1/user/edituser/:id
route.put('/edituser/:id',authentication,restrict(["user"]),editUser)

// http://localhost:2000/api/v1/user/getProfile
route.get('/getprofile',authentication,restrict(["user","admin"]),getProfile)

// http://localhost:2000/api/v1/user/deleteuser
route.delete('/deleteuser',authentication,restrict(["user","admin"]),deleteUser)



export default route
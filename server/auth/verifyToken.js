import jwt from "jsonwebtoken"
import User from "../models/user.model.js"

export const authentication = (req, res, next) => {
    const authToken = req.headers.authorization


    if (!authToken || !authToken.startsWith('Bearer ')) {
        return res.status(401).json({ message: "Authentification failed", success: false })
    }

    try {
        const token = authToken.split(" ")[1]
        const decoded = jwt.verify(token, process.env.JWT_CODE)
        req.userId = decoded.id
        next()
    } catch (error) {
        console.log(error);

        return res.status(500).json({ message: "Server issue", message: false })
    }

}

export const restrict = (roles) => async (req, res, next) => {
    try {
        const userId = req.userId    
        const user = await User.findById(userId)

        if (!user) {
            return res.status(400).json({ message: "User Not found", success: false })
        }
        const userRole = user.role

        if (userRole === "user" && roles.includes("user")) {
            next()
        } else if (userRole === "admin" && roles.includes("admin")) {
            next()
        } else {
            return res.status(403).json({ message: "You dont have access", sucess: false })
        }
    } catch (error) {
        console.log(error);
        

        return res.status(500).json({ message: "server issue", sucess: false })
    }
}
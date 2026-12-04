import userModel from "../models/user.model.js";
import bcrypt from "bcrypt"
export const getAllUsers = async (req, res, next) => {
    try {
        const users = await userModel.find().select("-password")
        if (!users) {
            return res.status(400).json({ message: "No users Found", success: true })

        }

        return res.status(200).json({ message: "All users fetched", success: true, users })

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "server issue", success: true })
    }
}

export const editUser = async (req, res, next) => {
    try {
        const userId = req.params.id

        const { name, email, phoneNumber, password } = req.body

        const isExist = await userModel.findById(userId)

        if (!isExist) {
            return res.status(400).json({ message: "User does not exist", sucess: false })
        }

        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        const data = { name, email, phoneNumber, hashedPassword }

        const updatedUser = await userModel.findByIdAndUpdate(userId, { $set: data }, { new: true })

        const { password: pswd, ...rest } = updatedUser._doc;

        return res.status(200).json({ message: "User Updated", success: true, updatedUser: { ...rest } })
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "server issue", success: false })
    }
}

export const getProfile = async (req, res, next) => {
    const userId = req.params.id
    try {

        const isExist = await userModel.findById(userId).select("-password")

        if (!isExist) {
            return res.status(400).json({ message: "Invalid Id", success: false })

        }
        return res.status(200).json({ message: "User Fetched", success: true, user })

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "server issue", success: false })
    }
}

export const deleteUser = async (req, res, next) => {
    const userId = req.userId
    try {
        const isExist = await userModel.findById(userId)

        if (!isExist) {
            return res.status(400).json({ message: "User does not exist", success: false })

        }
        const deleteUser = await findByIdAndDelete(userId)
        return res.status(200).json({ message: " User Deleted successfully", success: true })
        
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "server issue", success: false })
    }
}
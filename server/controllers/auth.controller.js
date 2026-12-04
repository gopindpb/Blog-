import User from "../models/user.model.js"
import bycrypt from "bcrypt"
import jwt from "jsonwebtoken"

const generateToken = (user) => {
    return jwt.sign({ id: user._id, name: user.name }, process.env.JWT_CODE, { expiresIn: "5d" })
}

export const registration = async (req, res, next) => {
    const { name, email, phoneNumber, password, role } = req.body

    try {
        let user = await User.findOne({ email })
        if (user) {
            return res.status(400).json({ message: "user already exist", success: false })
        }
        const salt = await bycrypt.genSalt(10)
        const hashedPassword = await bycrypt.hash(password, salt)
        user = new User({
            name,
            email,
            phoneNumber,
            password: hashedPassword,
            role
        })
        await user.save()
        return res.status(200).json({ message: "user registered successfully", success: true })
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "server issue", success:true })
    }

}

export const login = async (req, res, next) => {
    const { email } = req.body

    try {
        let user = await User.findOne({ email: email })

        if (!user) {
            return res.status(400).json({ message: "User not exist", success: false })
        }
        const isPasswordMatch = await bycrypt.compare(req.body.password, user.password)
        if (!isPasswordMatch) {
            return res.status(400).json({ message: "Invalid Password", success: false })
        }

        const token = generateToken(user)

        const { password, role, ...rest } = user._doc

        res.status(200).json({ message: "User Logged in Successfully", success: true, data: { ...rest }, token })

    } catch (error) {
        console.log(error);

        res.status(500).json({ message: "server issue", success: false })

    }
}


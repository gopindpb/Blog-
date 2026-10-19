import User from "../models/user.model.js"

export const registration = async (req,res,next)=>{
    const {name,email,phoneNumber,password,role} = req.body
    
    try {
        let user = await User.findOne({email})
        if(user){
           return res.status(400).json({message:"user already exist", success:false})
        }

        user = new User({
            name,
            email,
            phoneNumber,
            password
            
        })
        await user.save()
        return res.status(200).json({message:"user registered successfully",success:true})
    } catch (error) {
        res.status(500).json({message:"server issue"})
    }
    
}


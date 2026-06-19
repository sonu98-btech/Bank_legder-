import userModel from "../models/user.model.js"
import jwt from "jsonwebtoken"

export const authMiddleware = async (req,res,next)=>{
    const token= req.cookies.token
    console.log("Token from cookie:", token)
    if(!token){
        return res.status(401).json({message:"Unauthorized token"})
    }
    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        const user = await userModel.findOne({ email: decoded.email })
        if(!user){
            return res.status(401).json({message:"Unauthorized,user not found"})
        }
        req.user = user
        next()
    }catch(error){
        console.error("Error in auth middleware:", error)
        res.status(401).json({message:"Unauthorized"})
    }
}
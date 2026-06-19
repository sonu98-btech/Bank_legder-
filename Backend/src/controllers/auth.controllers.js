import userModel from "../models/user.model.js"
import {sendEmail} from "../services/mail.services.js"
import jwt from "jsonwebtoken"
export const registerController = async (req,res)=>{
    const {name,email,password} = req.body
   
        const existingUser = await userModel.findOne({email})
        if(existingUser){
            return res.status(400).json({message:"User already exists"})
        }
        const user = await userModel.create({name,email,password})

        const emailVerificationToken = jwt.sign({email}, process.env.JWT_SECRET);

        await sendEmail({
            to: email,
            subject: "Email Verification",
            html: `<p>Please verify your email by clicking the link below:</p>
                   <a href="http://localhost:3000/api/auth/verify-email?token=${emailVerificationToken}">Verify Email</a>
                     <p>This link will expire in 24 hours.</p>
                     <p>If you did not create an account, please ignore this email.</p>`,
            
        })
        res.status(201).json({message:"User registered successfully..",
        user})

    }

    //email verification controller

    export const verifyEmailController = async (req,res)=>{
        const {token} = req.query
        if(!token){
            return res.status(400).json({message:"Invalid token"})
        }
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET)
            const user = await userModel.findOne({email:decoded.email})
            if(!user){
                return res.status(400).json({message:"User not found"})
            }
            user.verified = true
            await user.save()
            const html = `<h1>Email Verified Successfully</h1>
                          <p>Your email has been verified. You can now log in to your account.</p>
                          <a href="http://localhost:3000/api/auth/login">Go to Login</a>`
            res.send(html)
        }
        catch(error){
            console.error("Error verifying email:", error)
            res.status(400).json({message:"Invalid or expired token"})
        }
    }

    //login controller

    export const loginController = async (req,res)=>{
        const {email,password} = req.body
        const user = await userModel.findOne({email})
        if(!user){
            return res.status(400).json({message:"User not found"})
        }
        if(!user.verified){
            return res.status(400).json({message:"Please verify your email first"})
        }
        const isMatch = await user.comparePassword(password)
        if(!isMatch){
            return res.status(400).json({message:"Invalid credentials"})
        }
        const token = jwt.sign({email:user.email}, process.env.JWT_SECRET, {expiresIn:"1d"})
        res.cookie("token", token)
        res.status(200).json({message:"Login successful",
             user:{
                name:user.name,
                email:user.email
             },
             token
        })
    }

    //get-me controller

    export const getMeController = async (req,res)=>{
        const user = req.user
        res.status(200).json({user:{
            name:user.name,
            email:user.email
        }})
    }
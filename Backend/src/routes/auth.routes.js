import userModel from "../models/user.model.js"
import express from "express"
import {registerValidator} from "../validators/auth.validator.js"
import {registerController,loginController,verifyEmailController,getMeController} from "../controllers/auth.controllers.js"
import {authMiddleware} from "../middlewares/auth.middleware.js"
export const AuthRouter = express.Router()

//register route
AuthRouter.post("/register", registerValidator, registerController)
//email verification route
AuthRouter.get("/verify-email", verifyEmailController)
//login route
AuthRouter.post("/login", loginController)
//get me route
AuthRouter.get("/get-me", authMiddleware, getMeController)



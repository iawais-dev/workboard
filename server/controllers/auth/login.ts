import type { Request, Response } from "express";
import { User } from "../../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken'

export async function login(req : Request, res:Response) {
    try {
        const {email, password} = req.body;

        const oldUser = await User.findOne({email})
         
        if(!oldUser){
            return res.status(401).json({message:"email or password incorrect!"})
        }
        else{
          const verifyPass = await bcrypt.compare(password,oldUser.password)

          if(!verifyPass){
            return res.status(401).json({message:"email or password incorrect!"})
          }
          else{

            const token = jwt.sign({email:oldUser.email, userId:oldUser._id},process.env.JWT_SECRET_KEY!)

            res.cookie("token",token,{
                httpOnly: true,
                maxAge: 24*60*60*1000,
                sameSite: "strict"
            })

            res.status(200).json({message: "user loggedIn!"})
          }
        }

        
    } catch (error) {
        res.status(500).json({message:"Error in the login", error})
    }
}
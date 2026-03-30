import { User } from "../../models/user.model.js";
import bcrypt from "bcryptjs";
import type { Request, Response } from "express";
import jwt from 'jsonwebtoken'

export async function signUp(req: Request, res: Response) {
    try {
        const { name, email, password } = req.body;

        const oldUser = await User.findOne({email});

        if (oldUser) {
            return res.status(200).json({ message: "user exists" })
        }
        else {
            const hashPassword = await bcrypt.hash(password, 10);

            const user = await User.create({
                name,
                email,
                password: hashPassword
            })

            //creating jwt token
            const token = jwt.sign({ email: user.email, userId: user._id }, process.env.JWT_SECRET_KEY!)

            //putting token in cookies
            res.cookie("token", token, {
                httpOnly: true, //save access from js
                sameSite: "strict",
                maxAge: 24 * 60 * 60 * 1000
            })

            res.status(201).json({ message: "user account created!", user: {
                name: user.name,
                email: user.email
            } })
        }



    } catch (error) {
        res.status(500).json({ message: "error in signup controller: ", error })
        // console.log("error in signup controller:", error)
    }
}
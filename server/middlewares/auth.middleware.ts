import type { NextFunction, Request, Response } from "express";
import jwt from 'jsonwebtoken'


export async function verifyUser(req: Request, res: Response, next: NextFunction) {

    const token = req.cookies.token;

    if (!token) {
        res.status(401).json({ message: "token not found!" })
    }
    else {
        try {
            const decode = jwt.verify(token, process.env.JWT_SECRET_KEY!);
            req.user = decode;
            next()
        } catch (error) {
            res.status(500).json({message:"error in the verification", error})
        }

    }



}
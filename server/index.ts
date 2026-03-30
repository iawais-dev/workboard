import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'

import authRoute from '../server/routes/auth.route.js'

dotenv.config()

const app = express()
app.use(cors({
    origin: "http://localhost:3000",
    credentials: true
}))


app.use('/api/auth',authRoute)


app.listen(3001, ()=>console.log("listening on 3001"))
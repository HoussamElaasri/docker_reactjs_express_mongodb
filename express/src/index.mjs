import express from "express"
import dotenv from "dotenv"
import { studentRouter } from "./Controllers/StudentController.mjs"
import cors from 'cors'

const app = new express()

app.use(express.json())
app.use(cors())

dotenv.config()

const PORT = process.env.PORT
app.use('/students',studentRouter)

app.listen(PORT,()=>{
  console.log('server run port:'+PORT)
})
// http://localhost:5173/students/login/5001
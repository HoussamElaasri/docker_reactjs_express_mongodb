import express from "express"
import dotenv from "dotenv"
import mongoose from "mongoose";
import { StudentModel } from "../Models/StudentModel.mjs";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

dotenv.config()
export const studentRouter = express.Router()
const DB = process.env.DB
const SALT = Number(process.env.SALT)

mongoose.connect(DB)
.then(()=>console.log("Connected to mongo"))
.catch((err)=>console.log(err))




studentRouter.post("/",async(req,res)=>{
    const {nom,age,filiere,email,mot_de_passe} = req.body
    if(!nom || !age || !filiere || !email|| !mot_de_passe){
        return res.status(400).send({"error":"bad request"})
    }
    const students = await StudentModel.find()
    const id = students.length > 0 ? students[students.length - 1].id + 1 : 1
    const existemail = students.find(s=>s.email == email)
    if(existemail){
        return res.status(400).send({"error":"email alr exist"})
    }
    const hashed = await bcrypt.hash(mot_de_passe,SALT)
    const saveuser = new StudentModel({
        id,
        nom,
        age,
        filiere,
        email,
        mot_de_passe : hashed
    })
    await saveuser.save()
    return res.status(201).send("user saved")
})

studentRouter.get('/',verifyToken,async(req,res)=>{
    const students = await StudentModel.find()

    if(students.length > 0){
        return res.status(200).send(students)
    }
    return res.status(404).send({"error":"no students rn"})
})

studentRouter.get('/:id',verifyToken,async(req,res)=>{
    const id = parseInt(req.params.id)
    const student =await StudentModel.findOne({id})
    if(!student){
        res.status(404).send("student not found")
    }
    res.status(200).send(student)
})

studentRouter.put('/:id',verifyToken,async(req,res)=>{
    const id = parseInt(req.params.id)
    const {nom,age,filiere,email} = req.body

    if(!nom || !age || !filiere || !email){
        return res.status(400).send({"error" :"bad req"})
    }


    const student = await StudentModel.findOneAndUpdate({id},{
        nom,
        age,
        filiere,
        email,
        updatedAt:Date.now()
    })
    if(!student){
        return res.status(404).send({"error" :"student not found"})
    }
    return res.status(200).send("student updated")
})


studentRouter.delete('/:id',verifyToken,async(req,res)=>{
    const id = parseInt(req.params.id)

    const student = await StudentModel.findOneAndDelete({id})

    if(!student){
        return res.status(404).send("student not found")
    }
    return res.status(200).send("student deleted")
})

const KEY = process.env.KEY

studentRouter.post('/login',async(req,res)=>{
    const {email,mot_de_passe} = req.body
    if(!email || !mot_de_passe){
        return res.status(400).send("bad request")
    }

    const student = await StudentModel.findOne({email})

    if (!student) {
    return res.status(404).send({"error" : "student not found"});
  }

    const ismatched = await bcrypt.compare(mot_de_passe,student.mot_de_passe)
    if(!ismatched){
        return res.status(404).send({"error" : "password error"})
    }
    const token = await jwt.sign({id:student._id},KEY,{"expiresIn":"1h"})

    return res.status(200).send({
        message : "welcome",
        token
    })
})



function verifyToken(req,res,next){
    const authHeaders = req.headers["authorization"]

    const token = authHeaders && authHeaders.split(" ")[1]
    if(!token){
        return res.status(401).send("token not found")
    }

    jwt.verify(token,KEY,(err)=>{
        if(err){
            return res.status(403).send("token invalid")
        }
        next()
    })
}

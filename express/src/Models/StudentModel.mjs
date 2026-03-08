import mongoose from "mongoose";

const StudentSchema = new mongoose.Schema({
    id : {type:mongoose.Schema.Types.Int32 , required : true , unique : true},
    nom : {type:mongoose.Schema.Types.String , required : true},
    age : {type:mongoose.Schema.Types.Int32 , required : true},
    filiere : {type:mongoose.Schema.Types.String , required : true},
    email : {type:mongoose.Schema.Types.String , required : true, unique : true},
    mot_de_passe : {type:mongoose.Schema.Types.String , required : true},
    createdAt : {type : Date , default : Date.now},
    updatedAt : {type : Date , default : Date.now},
})

export const StudentModel = mongoose.model('students',StudentSchema)
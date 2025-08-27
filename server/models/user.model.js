import mongoose from "mongoose";
import validator from "validator"

const userScheme = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        validate: [validator.isEmail, "Please provide valid email address"]
    },
    password: {
        type: String,
        required: true,
        select: false
    },
    education: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true,
        match: [/^\d{10}$/, 'Enter valid phone number.']
    },
    photo: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ["admin","user"],
        default: "user"
    },
    token: {
        type: String,
    }
},{timestamps: true})

export const User = mongoose.model("User", userScheme)
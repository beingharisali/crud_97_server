const mongoose = require('mongoose')
const {Schema} = mongoose

const userSchema = new Schema({
    firstName:{
        type:String,
        required: [true, "Please fill first name"],
        minLength:[3, "First name should be at least of 3 characters"],
        maxLength:[15, "First name cannot exceed 15 characters"]
    },
    lastName:{
        type:String,
        required: [true, "Please fill last name"],
        minLength:[3, "Last name should be at least of 3 characters"],
        maxLength:[15, "Last name cannot exceed 15 characters"]
    },
    email:{
        type:String,
        required:[true, "Please fill email field"],
        unique:[true, "Email already exist, please use another email"]
    },
    password:{
        type:String,
        required:[true, "Please fill password field"],
        minLength:[8, "Password must be at least of 8 characters"]
    }
})


const User = mongoose.model('user', userSchema)

module.exports = User
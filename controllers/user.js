const {StatusCodes} = require('http-status-codes')
const User = require('../models/User')
const bcrypt = require('bcryptjs')

const create=async (req, res)=>{
    try {
        const {firstName, lastName, email, password} = req.body;
        const hashedPassword = await bcrypt.hash(password, 10)
        const registeredUser = User.create({ 
            firstName:firstName, 
            lastName:lastName, 
            email:email, 
            password:hashedPassword
         })
        res.status(StatusCodes.CREATED).json({
            success:true,
            msg:"User created successfully",
            registeredUser
        })
    } catch (error) {
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            success:false,
            msg:"Internal Server Error, please try again after solving server issue"
        })
    }
}

const getUsers =async (req, res)=>{
    try {
        const users = await User.find({})
        res.status(StatusCodes.OK).json({
            success:true,
            msg:"Getting all users",
            users
        })
    } catch (error) {
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            success:false,
            msg:"Internal Server Error, please try again after solving server issue"
        })
    }
}
const getSingleUser =async (req, res)=>{
    try {
        const id = req.params.id
        console.log(id)
        const user = await User.findById(id)
        // const users = await User.find({})
        res.status(StatusCodes.OK).json({
            success:true,
            msg:"getting single user",
            user
        })
    } catch (error) {
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            success:false,
            msg:"Internal Server Error, please try again after solving server issue"
        })
    }
}
const editUser =async (req, res)=>{
    try {
        const id = req.params.id
        const body = req.body
        const editedUser = await User.findByIdAndUpdate(id, body, {new:true})
        res.status(StatusCodes.OK).json({
            success:true,
            msg:"User edited successfully",
            editedUser
        })
    } catch (error) {
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            success:false,
            msg:"Internal Server Error, please try again after solving server issue"
        })
    }
}
const deleteUser =async (req, res)=>{
    try {
        const id = req.params.id
        const deleteUser = await User.findByIdAndDelete(id)
        res.status(StatusCodes.OK).json({
            success:true,
            msg:`User with id ${id} deleted successfully`,
            deleteUser
        })
    } catch (error) {
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            success:false,
            msg:"Internal Server Error, please try again after solving server issue"
        })
    }
}
module.exports = {create, getUsers, editUser, deleteUser, getSingleUser}
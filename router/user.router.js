
const express = require("express")
const { createuser, deluser, userlogin, getall } = require("../controller/user.controller")

const userrouter = express.Router()


userrouter.post("/",async(req,res)=>{
    const data2 = req.body
    const data = await createuser(data2)
    data ? res.status(200).json({newdata : data , message : "usercreated sucessfully"}) : res.status(400).json({message : "failed"})
})


userrouter.delete("/:userid",async(req,res)=>{
    const data = await deluser(Number(req.params.userid))
    data ? res.status(200).json({newdata : data, message : "user deleted sucessfully"}) : res.status(400).json({message : "failed"})
})


userrouter.post("/login",async(req,res)=>{
    const data2 = req.body
    const data = await userlogin(data2)
    data ? res.status(200).json({newdata : data , message : "login sucessfully"}) : res.status(400).json({message : "failed"})
})



userrouter.get("/get/:userid",async(req,res)=>{
    const data = await getall(Number(req.params.userid))
    data ? res.status(200).json({newdata : data, message : " sucessfully"}) : res.status(400).json({message : "failed"})
})


module.exports = {
    userrouter
}

const express = require("express")
const { createroom, assignbookingroom } = require("../controller/room.controller")


const roomrouter = express.Router()


roomrouter.post("/",async (req,res)=>{
    const data = await req.body
    const newdata = await createroom(data)
    newdata ? res.status(200).json({data : newdata , message : "created sucessfully"}) : res.status(400).json({message : "failed"})
})



roomrouter.post("/assign",async (req,res)=>{
    const data = await req.body
    const newdata = await assignbookingroom(data)
    newdata ? res.status(200).json({data : newdata , message : "assign sucessfully"}) : res.status(400).json({message : "failed"})
})



module.exports = {
    roomrouter
}
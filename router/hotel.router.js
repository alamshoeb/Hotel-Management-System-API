
const express = require("express")
const { createhotel, assignhotelwithroom } = require("../controller/hotel.controller")



const hotelrouter = express.Router()


hotelrouter.post("/",async(req,res)=>{
    const data = await req.body
    const result = await createhotel(data)
    result ? res.status(200).json({newdata : result , message : "created sucessfully"}) : res.status(400).json({message : "failed"})
})



hotelrouter.post("/assign",async(req,res)=>{
    const data = await req.body
    const result = await assignhotelwithroom(data)
    result ? res.status(200).json({newdata : result , message : "assign  sucessfully"}) : res.status(400).json({message : "failed"})
})



module.exports = {
    hotelrouter
}
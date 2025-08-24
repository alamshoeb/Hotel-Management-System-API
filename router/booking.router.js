
const express = require("express")
const { createbooking, getbooking, assignbookinguser, updatebooking } = require("../controller/booking.controller")
const {  authenticatejwt } = require("../passport/middleware")

const bookingrouter = express.Router()



    bookingrouter.post("/",async(req,res)=>{
    const data = await req.body
    const result = await createbooking(data)
    result ? res.status(200).json({newdata : result , message : "created sucessfully"}) : res.status(400).json({message : "failed"})
})

   bookingrouter.get("/:bookingid",async(req,res)=>{
    const result = await getbooking(Number(req.params.bookingid))
    result ? res.status(200).json({newdata : result , message : " sucessfully"}) : res.status(400).json({message : "failed"})
})



    bookingrouter.post("/assignbookingwithuser",async(req,res)=>{
    const data = await req.body
    const result = await assignbookinguser(data)
    result ? res.status(200).json({newdata : result , message : "assign sucessfully"}) : res.status(400).json({message : "failed"})
})



    bookingrouter.put("/:idd",async(req,res)=>{
    const data = await req.body
    const result = await updatebooking(Number(req.params.idd),data)
    result ? res.status(200).json({newdata : result , message : "assign sucessfully"}) : res.status(400).json({message : "failed"})
})


module.exports = {
    bookingrouter
}
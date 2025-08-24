
const express = require("express")
const { createroles, getroles, assignroles } = require("../controller/roles.controller")
const { authenticatejwt } = require("../passport/middleware")
const { roleauthorization } = require("../role authorization/middleware")

const rolesrouter = express.Router()



rolesrouter.post("/",authenticatejwt,async(req,res)=>{
    const data = await req.body
    const result = await createroles(data)
    result ? res.status(200).json({newdata : result , message : "created sucessfully"}) : res.status(400).json({message : "failed"})
})



rolesrouter.get("/:roleid",authenticatejwt,roleauthorization(["Admin"]),async(req,res)=>{
    const result = await getroles(Number(req.params.roleid))
    result ? res.status(200).json({newdata : result , message : "created sucessfully"}) : res.status(400).json({message : "failed"})
})



rolesrouter.post("/assign",async(req,res)=>{
    const data = await req.body
    const result = await assignroles(data)
    result ? res.status(200).json({newdata : result , message : "assign sucessfully"}) : res.status(400).json({message : "failed"})
})




module.exports = {
    rolesrouter
}
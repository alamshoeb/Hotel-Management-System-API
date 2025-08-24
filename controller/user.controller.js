const { User } = require("../models/user.models")
const  bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const { Roles } = require("../models/roles.models")
const { Booking } = require("../models/booking.models")
const { Rooms } = require("../models/room.models")
const { Hotel } = require("../models/hotel.models")


const createuser = async (data)=>{
    const encpt = await bcrypt.hash(data.password,10)
    data.password = encpt
    const x = await User.create(data)
    return x
}


const deluser = async(userid)=>{
    const data = await  User.destroy({where : { id : userid}})
    return data
}


const getall = async(userid)=>{
    const data = await User.findOne({where : { id : userid},
        include : { model : Booking , include : { model : Rooms , include : { model : Hotel}}}})
        return data
}



const userlogin = async (data)=>{
    const x = await User.findOne({where : { email: data.email},include : {model : Roles}})
    const y = await bcrypt.compare(data.password,x.dataValues.password)

    const role = x.Roles.map(element => 
        element.rolesName
        
    );
 
    if(!x || !y){return null}
    else{
        var token = jwt.sign({
            id : x.dataValues.id,
            name : x.dataValues.userName,
            email : x.dataValues.email,
            isactive : x.dataValues.isActive,
            roles : role
        },process.env.JWT_SECRET ,{expiresIn : "2h"})

    }
    return {
        excesstoken : token
    }
}





module.exports = {
    createuser,deluser,userlogin,getall

}
const { Booking } = require("../models/booking.models")
const { Rooms } = require("../models/room.models")
const { User } = require("../models/user.models")


const createbooking = async (data)=>{
    const x = await Booking.create(data)
    return x

}


const getbooking = async(bookingid)=>{
    const x = await Booking.findOne({where : { id : bookingid },include : [{model : User},{model: Rooms}]})
    return x
}



const updatebooking = async(idd,data)=>{
    const x = await Booking.findOne({where : { id : idd}})
    if(x){
        const y = await Booking.update(data,{where : { id : idd}})
        return y
    }else{
        return null
    }
}






const assignbookinguser = async(data)=>{
    const x = await User.findOne({where : { id : data.userid}})
    const y = await Booking.findOne({where : { id : data.bookingid}})
    if(!x || !y){return null}
    else {
        const z = x.addBooking(y)
        return z
    }
}






module.exports = {
    createbooking,getbooking,assignbookinguser,updatebooking
}
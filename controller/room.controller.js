const { Booking } = require("../models/booking.models")
const { Rooms } = require("../models/room.models")

const createroom = async (data)=>{
const x = Rooms.create(data)
return x
}


const assignbookingroom = async(data)=>{
     const x = await Rooms.findOne({where : { id : data.roomid}})
    const y = await Booking.findOne({where : { id : data.bookingid}})
   
    if(!x || !y){return null}
    else {
        const z = x.addBooking(y)
        return z
    }
}



module.exports = {
    createroom,assignbookingroom
}
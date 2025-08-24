const { Hotel } = require("../models/hotel.models")
const { Rooms } = require("../models/room.models")

const createhotel = async (data)=>{
    const x = await Hotel.create(data)
    return x
}




const assignhotelwithroom = async(data)=>{
    const x = await Rooms.findOne({where : { id : data.roomid}})
    const y = await Hotel.findOne({where : { id : data.hotelid}})
    if(!x || !y){return null}
    else {
        const z = x.addHotel(y)
        return z
    }
}


module.exports = {
    createhotel,assignhotelwithroom
}
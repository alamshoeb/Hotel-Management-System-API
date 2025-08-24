
const express = require("express")
require("dotenv").config()
const { sequelize } = require("./database/config")
const { User } = require("./models/user.models")
const { Hotel } = require("./models/hotel.models")
const { Rooms } = require("./models/room.models")
const { Booking } = require("./models/booking.models")
const { userrouter } = require("./router/user.router")
const { hotelrouter } = require("./router/hotel.router")
const { roomrouter } = require("./router/room.router")
const { bookingrouter } = require("./router/booking.router")
const { Roles } = require("./models/roles.models")
const { rolesrouter } = require("./router/roles.router")

const app = express()
app.use(express.json())


app.use("/user",userrouter)
app.use("/hotel",hotelrouter)
app.use("/room",roomrouter)
app.use("/booking",bookingrouter)
app.use("/roles",rolesrouter)



app.get("/",(req,res)=>{
    res.end("hello")
})




app.listen(3020,()=>{
     sequelize.authenticate()
     sequelize.sync()
     Hotel.sync({alter : true})
     Rooms.sync({alter : true})
     Booking.sync({alter : true})
     User.sync({alter : true})
     Roles.sync({alter : true})
    console.log("application running on port : 3020");
   
    
})
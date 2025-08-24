const { DataTypes } = require("sequelize");
const { sequelize } = require("../database/config");
const { Booking } = require("./booking.models");

const Rooms = sequelize.define("Rooms",{
    id : { type : DataTypes.INTEGER,
        primaryKey : true,
        autoIncrement : true
    },
    price : {
        type : DataTypes.INTEGER,
        allowNull : false
    },
    room_Number : {
        type : DataTypes.INTEGER ,
        allowNull :false
    },
    isAvailable : {
        type : DataTypes.BOOLEAN,
        allowNull : false
    }
},{tableName : "room", timestamps : true})



Rooms.hasMany(Booking)
Booking.belongsTo(Rooms)

module.exports = {
    Rooms
}
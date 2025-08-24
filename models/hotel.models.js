const { DataTypes } = require("sequelize");
const { sequelize } = require("../database/config");
const { Rooms } = require("./room.models");

const Hotel = sequelize.define("Hotel",{
    id : {type : DataTypes.INTEGER,
        primaryKey : true,
        autoIncrement : true
    },
    hotelName : {
        type : DataTypes.STRING,
        allowNull: false
    },
    location : {
        type : DataTypes.STRING,
        allowNull: false
    },
    description : {
        type : DataTypes.STRING,
        allowNull: false
    }
},{tableName : "Hotel", timestamps : true})



Rooms.hasMany(Hotel)
Hotel.belongsTo(Rooms)



module.exports = {
    Hotel 
}
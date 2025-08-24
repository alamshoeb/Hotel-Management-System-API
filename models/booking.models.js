const { DataTypes } = require("sequelize");
const { sequelize } = require("../database/config");
const { User } = require("./user.models");

const Booking = sequelize.define("Booking",{
    id : { 
        type : DataTypes.INTEGER,
        primaryKey : true,
        autoIncrement : true
    },userid : {
        type : DataTypes.INTEGER,
        allowNull : false
    },room_Number : {
        type : DataTypes.INTEGER,
        allowNull : true
    },checkIn : {
         type : DataTypes.STRING,
        allowNull: false
    },checkOut : {
         type : DataTypes.STRING,
        allowNull: false
    },payment : {
         type : DataTypes.INTEGER,
        allowNull : false
    }
},{tableName : "Booking", timestamps : true})


User.hasMany(Booking)
Booking.belongsTo(User)


module.exports = {
    Booking
}
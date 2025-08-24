
const { DataTypes } = require("sequelize")

const  { sequelize } = require( "../database/config")



const User = sequelize.define("User",{
  id : { type : DataTypes.INTEGER, 
    primaryKey : true ,
    autoIncrement : true
  
  },
  userName : {
    type : DataTypes.STRING,
    allowNull : false
  },email : {
    type : DataTypes.STRING,
    allowNull : true
  },
  isActive : {
    type : DataTypes.BOOLEAN,
    allowNull : false
  },
  password : {
    type : DataTypes.STRING,
    allowNull : false
  }
    },{tableName : "User", timestamps : true})






    module.exports = {
      User
    }

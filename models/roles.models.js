const { DataTypes } = require("sequelize");
const { sequelize } = require("../database/config");
const { User } = require("./user.models");


const Roles = sequelize.define("Roles",{
    id : { type : DataTypes.INTEGER,
        primaryKey : true,
        autoIncrement : true
    },
    rolesName : {
        type : DataTypes.STRING,
        allowNull : true
    }

        
},{tableName : "Roles",timestamps : true})


User.belongsToMany(Roles,{through : "userhasroles"})
Roles.belongsToMany(User,{through : "userhasroles"})




module.exports = {
    Roles
}
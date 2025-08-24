const { Roles } = require("../models/roles.models")
const { User } = require("../models/user.models")


const createroles = async (data)=>{
const x = await Roles.create(data)
return x
}


const getroles = async(roleid)=>{
    const x = await Roles.findOne({where : {id : roleid}})
return x
}


const assignroles = async(data)=>{
    const x = await User.findOne({where : { id : data.userid}})
    const y = await Roles.findOne({where : { id : data.rolesid}})
    if(!x || !y){return null}
    else {
        const z = x.addRoles(y)
        return z
    }
}












module.exports = {
    createroles,getroles,assignroles




}
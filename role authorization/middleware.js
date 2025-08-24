

const roleauthorization = (requiredroles)=>async(req,res,next)=>{
const role = await req.user.roles
const findrole  = await role.find((ele)=>requiredroles.includes(ele))
if(!findrole){
    res.status(400).json({message : "forbiddenrequest"})
}else{
    next()
}


    
}



module.exports = {
    roleauthorization
}
const { passport} = require("./passport.stategy")


const authenticatejwt = passport.authenticate("jwt",{session : false})



module.exports = {
    authenticatejwt
}
const mongoose = require("mongoose");


const blacklistTokemSchem = new mongoose.Schema({
  token:{
    type:String,
    required:[true, "token is required to be added in blacklist"]
  }
},{
  timestamps:true

})

const tokenBlacklistModel = mongoose.model("blacklistToken",blacklistTokemSchem)
module.exports = tokenBlacklistModel
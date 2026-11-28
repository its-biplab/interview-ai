const { JsonWebTokenError } = require("jsonwebtoken");
const userModel = require("../../../models/user.model");
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
/**
 * @name registerUserController
 * @description register a new user
 * 
 */

async function registerUserController(req, res) {
  const {username,email, password} = req.body

  if(!username || !email || !password){
    return res.status(400).json({
       message:"please provide username, email, password"
    })
   
  }
  const isUserAlreadyExist = await userModel.findOne({
    $or: [ {username}, {email}]
  })
  if(isUserAlreadyExist){
    return res.status(400).json({
      message:"account already exist with this email address or username"
    })
  }
const hash = await bcrypt.hash(password,10)
const user = await userModel.create({
  username,
  email,
  password: hash
})
const token = jwt.sign(
  {id:user._id, username: user.username},
  process.env.JWT_SECRET,
  {expiresIn: "1d"}
)
res.cookie("token", token)
res.status(200).json({
  message: "user register successfully",
  user:{
    id:user._id,
    username: user.username,
    email: user.email
  },
})
}

module.exports = {registerUserController}
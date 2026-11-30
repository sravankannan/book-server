const users = require('../Model/userModel')
const bCrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

//register

exports.registerController = async (req, res) => {
  console.log("inside registerController");
  const { username, email, password } = req.body
  try {
    //find user in db
    const existingUser = await users.findOne({ email })
    if (existingUser) {
      res.status(409).json("User already exists..., please login")
    } else {
      let encryptedPassword = await bCrypt.hash(password, 10)
      const newUser = await users.create({
        username, email, password: encryptedPassword
      })
      res.status(201).json(newUser)
    }
  } catch (err) {
    res.status(405).json("error")
  }
}

//loginController
exports.loginController = async (req, res) => {
  console.log("inside loginController");
  const { email, password } = req.body
  console.log(req.body);

  try {
    //find user in db
    const existingUser = await users.findOne({ email })
    console.log(existingUser);

    if (existingUser) {
      const isPasswordMatch = await bCrypt.compare(password, existingUser.password)
      if (isPasswordMatch) {
        const token = jwt.sign({ userMail: email, role: existingUser.role }, process.env.jwtSecret)
        res.status(200).json({ user: existingUser, token })
      } else {
        res.status(409).json("Invaild Password")
      }
    } else {
      res.status(409).json("Invaild Email")
    }

  } catch (err) {
    res.status(405).json("error")
  }
}

//googleLoginController
exports.googleloginController = async (req, res) => {
  console.log("inside google login");
  const { email, password, username, picture } = req.body
  try {
    //find user in db
    const existingUser = await users.findOne({ email })
    if (existingUser) { 
      const token = jwt.sign({ userMail: email, role: existingUser.role }, process.env.jwtSecret)
      res.status(200).json({ user: existingUser, token })
    } else {
      let encryptPassword = await bCrypt.hash(password, 10)
      const newUser = await users.create({
        username, email, password: encryptPassword, profilePic: picture
      })
      const token = jwt.sign({ userMail: email, role:newUser.role }, process.env.jwtSecret)
      res.status(201).json({  user:  newUser, token })
    }

  } catch (err) {
    res.status(405).json("error")
  }
}

//editUserController

exports.editUserController = async (req, res) => {
  console.log("inside edit user Controller");



  const { id } = req.params
  const email = req.payload
  const { username, password, profilePic, bio, role } = req.body
  let encryptedPassword = await bCrypt.hash(password, 10)
  const updatePicture = req.file ? req.file.filename : profilePic
  try {
    const updateUser = await users.findByIdAndUpdate({ _id: id },
      {username, email, password: encryptedPassword, profilePic: updatePicture, bio, role}, { new: true })
    res.status(200).json(updateUser)
  } catch (err) {
    res.status(405).json("error")

  }

}

//getAllUsersController
exports.getAllUsersController =  async (req,res)=>{
  console.log("Inside get AllUsers Controller");

  const allUsers = await users.find({role:{$ne:'admin'}})
  res.status(200).json(allUsers)
  
}
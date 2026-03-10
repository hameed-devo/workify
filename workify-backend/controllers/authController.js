const Worker = require("../models/Worker")
const User = require("../models/User")

const jwt = require("jsonwebtoken")
const bcrypt = require("bcryptjs")
exports.registerWorker = async (req,res)=>{

  try{

    const {name,email,password,profession,experience,location,phone} = req.body

    const existingWorker = await Worker.findOne({email})

    if(existingWorker){
      return res.status(400).json({message:"Worker already exists"})
    }

    const hashedPassword = await bcrypt.hash(password,10)

    const worker = new Worker({
      name,
      email,
      password:hashedPassword,
      profession,
      experience,
      location,
      phone
    })

    await worker.save()

    res.json({message:"Worker registered successfully"})

  }catch(error){
    res.status(500).json({message:error.message})
  }

}
exports.loginWorker = async (req,res)=>{
  try{

    const {email,password} = req.body

    const worker = await Worker.findOne({email})

    if(!worker){
      return res.status(400).json({message:"Worker not found"})
    }

    const isMatch = await bcrypt.compare(password,worker.password)

    if(!isMatch){
      return res.status(400).json({message:"Invalid password"})
    }

    const token = jwt.sign(
      {id:worker._id},
      process.env.JWT_SECRET || "workifysecret",
      {expiresIn:"7d"}
    )

    res.json({
      token,
      workerId:worker._id,
      name:worker.name
    })

  }catch(error){
    res.status(500).json({message:error.message})
  }
}
// USER REGISTER
exports.registerUser = async (req,res)=>{
  try{

    const {name,email,password,phone} = req.body

    const existingUser = await User.findOne({email})

    if(existingUser){
      return res.status(400).json({message:"User already exists"})
    }

    const hashedPassword = await bcrypt.hash(password,10)

    const user = new User({
      name,
      email,
      password:hashedPassword,
      phone
    })

    await user.save()

    res.json({message:"User registered successfully"})

  }catch(error){
    res.status(500).json({message:error.message})
  }
}


// USER LOGIN
exports.loginUser = async (req,res)=>{

  try{

    const {email,password} = req.body

    const user = await User.findOne({email})

    if(!user){
      return res.status(400).json({message:"User not found"})
    }

    const isMatch = await bcrypt.compare(password,user.password)

    if(!isMatch){
      return res.status(400).json({message:"Invalid password"})
    }

    const token = jwt.sign(
      {id:user._id},
      process.env.JWT_SECRET || "workifysecret",
      {expiresIn:"7d"}
    )

    res.json({
      token,
      userId:user._id,
      name:user.name
    })

  }catch(error){
    res.status(500).json({message:error.message})
  }

}
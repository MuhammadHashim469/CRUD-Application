const userModel =require('../Schema/User.Schema')
const bcrypt =require('bcrypt');
const jwt  = require('jsonwebtoken');

exports.register= async (req,res)=>{
    const {name,email,password,role}= req.body;
    const hash = await bcrypt.hash(password,10);
    const newUser = await userModel.create({
        name,
        email,
        password:hash,
        role
    })
    res.status(201).json({
    message:'User Create Successfully',
    newUser,
    })
};
exports.login=async (req,res)=>{
    const {email,password} = req.body;
    const user = await userModel.find({email});
    if(!user) return res.status(400).json({
        message:"User Not Found"
    });
    isMatch =await bcrypt.compare(password,user.password);
    if(!isMatch) return res.status(400).json({
        message:'Invalid Password'
    });
    const token=jwt.sign({id: user.id ,role:user.role},process.env.JWT_SECRET)
    res.json({token});
};
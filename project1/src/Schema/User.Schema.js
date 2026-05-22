const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
name:{
    type:String,
    require:true
},
email:{
    type:String,
    require:true,
    unique:true
},
password:{
    type:String,
    require:true
},
role:{
    type:String,
    enum:["Employee", "Manager"],
    default:'Employee'
},
leaveBalance:{
    type:Number,
    default:20
}
});
const userModel = mongoose.model("user",userSchema);
module.exports=userModel;
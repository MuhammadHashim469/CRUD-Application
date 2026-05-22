import mongoose from 'mongoose';


const userSchema = new mongoose.Schema({
  Name: {
    type: String,
    required: true
  },
  User_Name: {
    type: String,
    required: true
  },
  Number: {
    type: String,
    required: true
  },
  Email: {
    type: String,
    required: true
  },
  seq: {
    type: Number
  }
});




const User = mongoose.model("user", userSchema);

export default User;

import { request, response } from 'express';
import userModel from '../model/user.schema.js';

export const Adduser = async (request, response) => {
  try {
    const newuser = new userModel(request.body); 

    const savedUser = await newuser.save();

    return response.status(201).json({
      message: 'user create successfully',
      data: savedUser,
    });

  } catch (error) {

    return response.status(500).json({
      message: error.message,
    });
  }
};

export const getUsers= async( request,response)=>{
  try{
   const users =  await userModel.find({});
   response.status(200).json(users)
  }catch(eroor){
    response.status(400).json({
      message:eroor.message
    });
  }
}

export const getUser= async(request,response)=>{
  try{
    const user = await userModel.findById(request.params.id);
    response.status(200).json(user)

  }catch(eroor){
    response.status(400).json({
      message:eroor.message
    })
  }
}

export const editUser=async(request,response)=>{
   let user = request.body;
    const edituser= new userModel(user);
   
    try{
      await userModel.updateOne({_id: request.params.id},edituser)
      response.status(201).json(edituser)
    }
catch(eroor){
    response.status(400).json({
      message:eroor.message
    })
  }
}
export const deleteUser=async(request,response)=>{
  try{
  await userModel.deleteOne({_id: request.params.id});
  response.status(200).json({
    message:'User Delete successfully'
  })
  
  }catch(eroor){
    response.status(400).json({message:eroor.message})
  }
}
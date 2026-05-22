import axios from "axios";

const URL = "http://localhost:5000";

export const addUser = async (data) => {
  try {
    return await axios.post(`${URL}/add`, data);
  } catch (error) {
    console.log("error while calling addUser api", error);
  }
};
export const allUsers =async()=>{
  try{
    return await axios.get(`${URL}/all`);
  }catch(eroor){
    console.log("While Calling Alluser Api",eroor);
  }
}
export const getUser=async(id)=>{
  try{
  return await axios.get(`${URL}/${id}`)
  }catch(eroor){
    console.log('eroor whilw calling getUser Api',eroor);
  }
}

export const editUser= async(user ,id)=>{
  try{
  return await axios.put(`${URL}/${id}`,user)
  }catch(eroor){
    console.log('eroor while calling editUser Api',eroor)
  }
}
export const deleteUser= async(id)=>{
  try{
  return await axios.delete(`${URL}/${id}`)
  }catch(eroor){
    console.log("eroor while calling deleteUser Api",eroor);
  }
}
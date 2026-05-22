// api.js
import axios from 'axios';

const URL = 'http://localhost:5000'; // ✅ backend port, http

export const Adduser = async (data) => {
  try {
    return await axios.post(`${URL}/add`, data);
  } catch (error) {
    console.log('error while calling User api', error);
  }
};

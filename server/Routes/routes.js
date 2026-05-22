import express from "express";
import { Adduser , getUsers ,getUser ,editUser,deleteUser} from "../controller/user.controller.js";


const router = express.Router();

router.post('/add', Adduser); 
router.get('/all', getUsers); 
router.get('/:id', getUser);
router.put('/:id', editUser);
router.delete('/:id',deleteUser);
export default router;
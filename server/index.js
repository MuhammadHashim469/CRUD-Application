import dotenv from "dotenv";
dotenv.config();

import cors from "cors";
import express from "express";
import connectDB from "./database/db.js";
import Routes from "./Routes/routes.js";

const app = express();

app.use(cors());
app.use(express.json()); 

app.use('/', Routes); 

connectDB();

app.listen(5000, () => {
    console.log('Server running on port 5000');
});
const express = require('express');
const app =express();


const authRoutes = require('./Routes/auth.route');
 const leaveRoutes = require('./Routes/auth.route');
 app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/leaves", leaveRoutes);


module.exports =app;
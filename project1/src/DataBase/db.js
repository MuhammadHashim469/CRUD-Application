const mongoose = require('mongoose');
const dns= require("node:dns/promises")

async function ConnectDB(){
     dns.setServers(["1.1.1.1", "1.0.0.1", "8.8.8.8"]);  
     try{
        await mongoose.connect(process.env.DB_URL)
        console.log('Database Connect Successfully');
     }catch(eroor){
        console.log("Eroor While Connect DB",eroor)
     }
}
module.exports=ConnectDB
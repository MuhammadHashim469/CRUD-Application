require("dotenv").config();
const app =require('./src/app');
const ConectDb=require('./src/DataBase/db')
ConectDb();
try{
    app.listen(process.env.PORT ,()=>{
        console.log(`Server is Running On ${process.env.PORT}`)
    })
}catch(eroor){
console.log(eroor);
}


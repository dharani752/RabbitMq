const express=require('express')
const app=express() 
const {router}=require('./routes/app')
const connectDB=require('../connection')
const  Connect=require('./rabbitmq/connection')
const consumesmsg=require('./rabbitmq/consumer')
app.use(express.json());
app.use('/',router)

app.listen(3001,async()=>{
    await connectDB();
    Connect();
    consumesmsg();
    console.log("this is the running on the 3001 port")
    
})
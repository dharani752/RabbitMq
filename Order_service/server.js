const express=require('express')
const app=express() 
const {router}=require('./routes/app')
const connectDB=require('../connection')
connectDB()
app.use(express.json());
app.use('/order',router)

app.listen(3001,()=>{
    console.log("this is the running on the 3001 port")
    
})
const express=require('express')
const app=express() 
const connectDB=require('./connection');
const { default: axios } = require('axios');

app.use(express.json());
app.post('/orders',async(req,res)=>{
    try{
        const respones=await axios.post('http://localhost:3001',req.body)
        console.log("posttttt")
        res.json(respones.data)
    }
    catch(err){
        console.log(err)
        res.status(500).json({ error: 'Order Service down' });
    }
    

})

app.listen(3000,async()=>{
    await connectDB();
    console.log("this is the running on the 3000 port")
    
})
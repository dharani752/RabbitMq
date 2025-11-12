const mongoose=require('mongoose') 
const connectDB=async()=>{
    try{
    await mongoose.connect('mongodb://127.0.0.1:27017/RabbitMq',{
    useNewUrlParser: true,
    useUnifiedTopology: true,
    }).then(()=>{
        console.log("hello")
    }
        
    ).catch(()=>{
        console.log('hello2')
    })
    console.log("connected sucessfully")
    }
    catch(err){
        console.log("error ocuured",err)

    }

}
module.exports=connectDB


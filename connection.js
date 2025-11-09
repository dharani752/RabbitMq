const mongoose=require('mongoose') 
const connectDB=async()=>{
    try{
    await mongoose.connect('mongodb://127.0.0.1:27017/Skillora',{
    useNewUrlParser: true,
    useUnifiedTopology: true,
    })
    console.log("connected sucessfully")
    }
    catch(err){
        console.log("error ocuured",err)

    }

}
module.exports=connectDB


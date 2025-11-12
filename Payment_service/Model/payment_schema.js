const mongoose=require('mongoose')

const schema_payment=new mongoose.Schema({
    orderId:{
        type:String,
        required:true,
    },
    amount:{
        type:Number,
        required:true
    },
    status:{
        type:String,
        default:'Pending'
    },
    quantity:{
        type:Number,
        default:1
    },
    productId:{
        type:String,
        required:true
    }
   
},{timestamps:true}) 

const payment=mongoose.model('payment',schema_payment)
module.exports=payment
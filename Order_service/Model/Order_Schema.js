const mongoose=require('mongoose')

const schema_order=new mongoose.Schema({
    userId:{
        type:String,
        required:true
    },
    productId:{
        type:String,
        required:true
    },
    quantity:{
        type:Number,
        default:1 
    },
    totalPrice:{
        type:Number,
        required:true
    },
    status:{
        type:String,
        default:"PENDING",

    },
    paymentStatus:{
        type:String,
        default:"PENDING",

    },
    inventoryStatus:{

        type:String,
        default:"PENDING",
    },
    remarks:{
        type:String,
        default:"Nothing"
    }
   

},{timestamps:true})

const Order=mongoose.model('Order',schema_order)
module.exports=Order
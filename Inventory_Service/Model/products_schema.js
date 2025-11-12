const mongoose=require('mongoose')

const product_schema=new mongoose.Schema({
    productId:{
        type:String,
        required:true
    },
    quantityAvailable:{
        type:Number,
        default:50
    },
    Status:{
        type:String,
        default:'Pending'

    }

},{timestamps:true})

const Product=mongoose.model('Product',product_schema) 

module.exports=Product
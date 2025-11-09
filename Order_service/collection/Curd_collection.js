const {Order}=require('../Model/Order_Schema');

const Post_order=async(req,res)=>{
    
    const order_data=req.body
    console.log(order_data)
    try{
        const  data1=await new Order(order_data) 
        console.log("order is stored in db")
        res.json({'msg':'stored sucesfully'})
    }
    catch(err){
        console.log('something wnet wrong',err)
        res.json({'msg':'something went wrong'})
    } 

    
}
module.exports={Post_order}
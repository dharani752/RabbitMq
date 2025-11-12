const Order=require('../Model/Order_Schema');
const sendmsg =require('../rabbitmq/publisher')

const Post_order=async(req,res)=>{
    
    const order_data=req.body
    console.log(order_data)
    try{
        const  data1=await new Order(order_data).save()
        console.log("order is stored in db")
        const dataorder={"orderId": data1._id,"userId": order_data.userId,"productId": order_data.productId,"quantity": order_data.quantity,"amount": order_data.totalPrice}
        await sendmsg(dataorder)
        console.log("this is sent to the publisher")
        res.json({'data':'stored sucesfully'})
        
        
}
        
    
    catch(err){
        console.log('something wnet wrong',err)
        res.json({'data':'something went wrong'})
        return 'sorry oops'
    } 

    
}
module.exports={Post_order}
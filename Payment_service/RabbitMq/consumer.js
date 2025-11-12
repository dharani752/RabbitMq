const Connect=require('./connection')
const payment=require('../Model/payment_schema')
const msg=require('./publisher')
const consumesMsg=async()=>{
    const channel=await Connect();
    await channel.assertQueue('paymentQueue',{durable: true}) 
    await channel.consume('paymentQueue',async(data)=>{
        const order = JSON.parse(data.content.toString());
        console.log("this is consume of paymentqueue",order)
        order.status="Falied"
        if(order.status=="Sucess"){
            const paymentdata=await new payment(order).save()
            console.log(paymentdata,"this is storing data in the payment queue")
            await msg(paymentdata);
            channel.ack(data);
        }
        else{
            const paymentdata=await new payment(order).save()
            await channel.assertQueue('orderUpdate',{durable: true}) 
            const data1={paymentStatus: 'Falied',orderId:paymentdata.orderId}
            await channel.sendToQueue('orderUpdate',Buffer.from(JSON.stringify(data1))) 
            channel.ack(data);

        }
    })

}
module.exports=consumesMsg
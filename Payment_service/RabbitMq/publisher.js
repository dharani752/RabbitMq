const amqp = require('amqplib'); 
const Connect= require('./connection')
const msg=async (data)=>{
    const channel=await Connect();
    await channel.assertQueue('inventoryQueue',{durable:true}) 
    if(data!==undefined){
        console.log('i am paymnt publisher')
        await channel.sendToQueue('inventoryQueue',Buffer.from(JSON.stringify(data)))
    }
    
   
    
}

module.exports=msg


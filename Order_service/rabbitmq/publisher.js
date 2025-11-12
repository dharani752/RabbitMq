const Connect=require('../rabbitmq/connection.js') 


const sendmsg=async(data)=>{
    const channel=await Connect();
    await channel.assertQueue('paymentQueue',{durable: true}) 
    
    await channel.sendToQueue('paymentQueue',Buffer.from(JSON.stringify(data)),{persistent: true})
    console.log(data,'this is in publisher')
  
    
}

module.exports=sendmsg
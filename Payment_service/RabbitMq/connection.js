const rmq=require('amqplib') 
let channel = null;
async function Connect(){
    if (channel) return channel;
    const connection=await rmq.connect('amqp://localhost')
    channel=await connection.createChannel()
    return channel
   
}

module.exports=Connect
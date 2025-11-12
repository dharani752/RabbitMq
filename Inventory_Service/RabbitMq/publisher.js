const connect = require('./connection');

const msg = async (data) => {
  console.log("Sending message to orderUpdate queue...");

  
  const channel = await connect();

 
  await channel.assertQueue('orderUpdate', { durable: true });
  

   if(data!==undefined){
        await channel.sendToQueue('orderUpdate', Buffer.from(JSON.stringify(data)));
    }
 

  console.log("Message sent to Order Service:", data);
};

module.exports = msg;



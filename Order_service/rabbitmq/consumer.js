const Connect = require('../rabbitmq/connection.js');
const Order = require('../Model/Order_Schema.js');

const consumesMsg = async () => {
  const channel = await Connect();
  await channel.assertQueue('orderUpdate', { durable: true });

  console.log("Order Service is waiting for messages from orderUpdate queue...");

  channel.consume('orderUpdate', async (msg) => {
    if (!msg) return;

    try {
      const data = JSON.parse(msg.content.toString());
      console.log(" Message received in Order Service:", data);

    
      const order = await Order.findById(data.orderId);
      if (!order) {
        console.log(" Order not found for ID:", data.orderId);
        channel.ack(msg);
        return;
      }

      
      if (data.paymentStatus === "SUCCESS") {
        order.paymentStatus = "SUCCESS";
      } else if (data.paymentStatus === "FAILED") {
        order.paymentStatus = "FAILED";
      }

      if (data.inventoryStatus) {
        order.inventoryStatus = data.inventoryStatus;
      }

    
      if (order.paymentStatus === "SUCCESS" && order.inventoryStatus === "SUCCESS") {
        order.status = "COMPLETED";
      } else if (order.paymentStatus === "FAILED" || order.inventoryStatus === "FAILED") {
        order.status = "FAILED";
      }

      order.remarks = data.remarks || "Updated via message queue";

      await order.save();
      if(order. status==='COMPLETED'){
         console.log(" Order updated successfully:", order);
      }
      else{
        console.log('Sorry placed order is unsucessfully :',order)
      }
     

      channel.ack(msg);
    } catch (err) {
      console.error("Error processing order update:", err.message);
      channel.nack(msg, false, false);
    }
  });
};

module.exports = consumesMsg;

const Product = require('../Model/products_schema');
const connect = require('../RabbitMq/connection');
const msg = require('./publisher');

const consumeMsg = async () => {
  const channel = await connect();
  await channel.assertQueue('inventoryQueue', { durable: true });

  console.log("Inventory Service is waiting for messages...");

  channel.consume('inventoryQueue', async (message) => {
    if (!message) return;

    try {
      const details = JSON.parse(message.content.toString());
      console.log("Received message:", details);

      const product = await Product.findOne({ productId: details.productId });

      let inventoryStatus = "FAILED";

      if (product) {
        const remaining = product.quantityAvailable - details.quantity;

        if (remaining >= 0) {
          product.quantityAvailable = remaining;
          await product.save();
          inventoryStatus = "SUCCESS";
          console.log(`Stock updated for ${details.productId}: Remaining = ${remaining}`);
        } else {
          console.log(`Out of stock for ${details.productId}`);
        }
      } else {
        console.log(`Product ${details.productId} not found. Creating new record...`);

        const newProduct = new Product({
          productId: details.productId,
          quantityAvailable: 50 - details.quantity,
          status: 'Added'
        });

        await newProduct.save();
        inventoryStatus = "SUCCESS";
        console.log(`✅ New product created with updated stock for ${details.productId}`);
      }

      // ✅ Send message to Order Service through orderUpdate queue
      const data1 = {
        orderId: details.orderId,
        paymentStatus: 'SUCCESS',        // from earlier payment flow
        inventoryStatus: inventoryStatus, // SUCCESS or FAILED
        remarks: inventoryStatus === 'SUCCESS'
          ? 'Stock updated successfully'
          : 'Out of stock - inventory update failed'
      };

      await msg(data1); // Send to publisher

      channel.ack(message);
    } catch (err) {
      console.error("Error processing message:", err.message);
      channel.nack(message, false, false);
    }
  });
};

module.exports = consumeMsg;

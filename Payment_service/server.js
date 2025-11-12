const consumesMsg=require('./RabbitMq/consumer') 
const msg=require('./RabbitMq/publisher')  
const connectDB=require('../connection')
const main_code=async()=>{
    await connectDB();
    consumesMsg();
    msg();

}
main_code()

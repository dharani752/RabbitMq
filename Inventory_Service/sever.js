const consumeMsg=require('./RabbitMq/consumer') 
const msg=require('./RabbitMq/publisher')  
const connectDB=require('../connection')
const main_code=async()=>{
    await connectDB();
    consumeMsg();
    

}
main_code()


import mongoose from 'mongoose';

const connectDB = async () => {
    try{
        const conn = await mongoose.connect(process.env.MONGO_URI,{
            autoIndex: true,
        })
        console.log("Mongo DB Connected************"," hostName:",conn.connection.host,'--', "dbName:", conn.connection.name );

    }catch(err){
        console.log("Error found in connecting to DB!!!!!",err.message);
        process.exit(1);
    }
}

export default connectDB;
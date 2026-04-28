import dotenv from 'dotenv';
dotenv.config(); 
import app from './app.js';
import connectDB from './dbConfig/posDB.js';
import { initRedis } from './services/redisClient.js';
import userModel from './modals/User.js';
import { categoryModel } from './modals/Category.js';


const PORT = process.env.PORT || 5030

const startServer = async () => {
    try{
        await connectDB()
        await initRedis();

        // const result = await categoryModel.updateMany(
        //     {},
        //     {
        //         $set:{
        //                isdeleted: false,
        //                deletedBy:null,
        //                isArchived: false,
        //             isRestored: false,
        //             restoredBy: null,
        //             restoredAt: null

        //         }
        //     }
        // )
        // console.log('Update User Model',result)
        app.listen(PORT, () => console.log("Server listening:", PORT));



    }catch(err){
        console.log('Failed to start server', err.message )
        process.exit(-1);
    }
  
};

startServer()



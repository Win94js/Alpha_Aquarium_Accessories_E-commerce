import { createClient } from "redis";

const redisUrl = process.env.redisUrl || "redis://localhost:6379";
export const redisClient = createClient({url:redisUrl});

redisClient.on('connect', () => console.log('Redis Client Connected'));
redisClient.on('error',(err) => console.error("Redit client error",err));


export const initRedis = async() => {
    if(!redisClient.isOpen) await redisClient.connect();
    console.log('Redis connected')
}

// _________________&&&&&&&&&_________________
// services/redisClient.js
// import { createClient } from 'redis';

// // Use environment variables for production security
// // If you are still in development, you can keep the hardcoded values for now, 
// // but move them to your .env file before deploying to production.
// const REDIS_HOST = process.env.REDIS_HOST || 'redis-16852.c321.us-east-1-2.ec2.cloud.redislabs.com';
// const REDIS_PORT = parseInt(process.env.REDIS_PORT) || 16852;
// const REDIS_USER = process.env.REDIS_USERNAME || 'default';
// const REDIS_PASS = process.env.REDIS_PASSWORD || 'mNTM04G3U0yJIiPLg2Mel8pQadSPJCV0'; // <-- Use your actual password

// export const redisClient = createClient({
//     username: REDIS_USER,
//     password: REDIS_PASS,
//     socket: {
//         host: REDIS_HOST,
//         port: REDIS_PORT
//     }
// });

// redisClient.on('connect', () => console.log('Redis Client Connected'));
// redisClient.on('error', (err) => console.error("Redis client error:", err));

// // This function is what you call in your main server.js to ensure connection before routes run
// export const initRedis = async() => {
//     if(!redisClient.isOpen) {
//         await redisClient.connect();
//         console.log('Redis connected successfully via initRedis');
        
//         // Optional: Run a test command to confirm it works
//         // await redisClient.set('test_connection', 'ok');
//         // console.log(await redisClient.get('test_connection'));
//     }
// };

// // Removed the auto-connecting IIFE from previous iterations




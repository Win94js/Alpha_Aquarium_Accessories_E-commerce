import express from 'express';
import cors from 'cors';
import morgan from 'morgan';

import adminRoute from './routes/v1/adminRoute.js';
import categoryRoute from './routes/v1/categoryRoute.js'
import productRoute from './routes/v1/productRoute.js';
import cartRoute from './routes/v1/cartRoute.js';
import wishlistRoute from './routes/v1/wishlistRoute.js';
import orderRoute from './routes/v1/orderRoute.js';
import feedbackRoute from './routes/v1/feedbackRoute.js';
import reportRoute from './routes/v1/reportRoute.js';
import { isAuthenticated } from './middlewear/checkAuth.js';
import cookieParser from 'cookie-parser';
import { httpLogger } from './logger.js';
import { errorHandler } from './middlewear/errorHandler.js';

const app = express();
app.use(express.json())
app.use(cookieParser());

app.use(express.urlencoded({ extended: true }));

const normalizeOriginList = (value) =>
  String(value || "")
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean);

const envOrigins = [
  ...normalizeOriginList(process.env.CORS_ORIGIN),
  ...normalizeOriginList(process.env.CORS_ORIGINS),
];

const defaultOrigins = ["http://localhost:3000", "http://localhost:3001"];
const allowedOrigins = Array.from(new Set([...envOrigins, ...defaultOrigins]));

const allowAllOrigins = envOrigins.includes("*");
const isDev = process.env.NODE_ENV !== "production";

const isAllowedOrigin = (origin) => {
  if (!origin) return true; // non-browser requests (curl, Postman, server-to-server)
  if (allowAllOrigins) return true;
  if (allowedOrigins.includes(origin)) return true;

  // Dev-friendly: allow any localhost/127.0.0.1 port so frontend ports (e.g. 5173) don't break.
  if (isDev && /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin)) {
    return true;
  }

  return false;
};

app.use(
  cors({
    origin: (origin, callback) => {
      if (isAllowedOrigin(origin)) {
        callback(null, true);
      } else {
        callback(new Error(`Not allowed by CORS: ${origin}`));
      }
    },
    credentials: true,
  })
);
// Middleware to log HTTP requests
const loggerStream = {
  write: (message) => {
    httpLogger.info(message.trim());
  }
};

app.use(morgan("combined", { stream: loggerStream }));
// app.use(morgan())
app.use('/api/v1/account',adminRoute);
app.use('/api/v1/category',categoryRoute)
app.use('/api/v1/product',productRoute);
app.use('/api/v1/cart',isAuthenticated,cartRoute);
app.use('/api/v1/wishlist',isAuthenticated,wishlistRoute);
app.use('/api/v1/orders',isAuthenticated,orderRoute);
app.use('/api/v1/feedback',isAuthenticated,feedbackRoute);
app.use('/api/v1/reports',reportRoute);
app.use(errorHandler);
export default app;

import { checkAuthLogger } from "../logger.js";

export const errorHandler = (err, req, res, next) => {
  // console.log('errors from errorhandler',err)
  checkAuthLogger.error("Error occur", {
    message: err.message  ,
    errors:err.errors,
    // stack: err.stack,
    userId: req.user?.id,
    ip: req.ip,
    userAgent: req.headers["user-agent"],
    path: req.originalUrl,
    method: req.method,
    statusCode: err.statusCode || 500
  });

  return res.status(err.statusCode || 500).json({
    message: err.message || "Internal Server Error",
    errors : err.errors
  });
};

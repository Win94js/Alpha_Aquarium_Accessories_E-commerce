// logger.js

import { createLogger, format, transports , config } from 'winston';
import  DailyRotateFile from 'winston-daily-rotate-file';
import winston from 'winston';
import path from 'path';
import fs from 'fs';
import dayjs from 'dayjs';



const customLevels = {
  levels: {
    critical: 0,
    error: 1,
    warn: 2,
    info: 3,
    debug: 4
  },
  colors: {
    critical: 'red',
    error: 'red',
    warn: 'yellow',
    info: 'green',
    debug: 'blue'
  }
};

let LOG_LEVEL = process.env.LOG_LEVEL || 'info'; 


const checkDir = (dirPath) =>{
    if(!fs.existsSync(dirPath)) fs.mkdirSync(dirPath,{recursive:true})
}

const today = dayjs().format("DD-MM-YYYY");
const baseLogDir = path.join(process.cwd(),"logs",today);

const securityDir = path.join(baseLogDir,"securityLog");
const auditDir = path.join(baseLogDir,"auditLog");
const httpDir = path.join(baseLogDir,'httpLog')
checkDir(securityDir);
checkDir(auditDir);
checkDir(httpDir);


const logFormat = format.combine(
    format.timestamp({format: "YYYY-MM-DD HH:mm:ss"}),
    format.printf(({ timestamp, level,errors, message, userId, userAgent, stack,ip,action,statusCode }) => {
    let logMessage = `${timestamp} : ${level} :`;

      if (statusCode) {
        logMessage += ` [Status Code: ${statusCode}]`;
    }
    if (userId) {
        logMessage += ` [UID: ${userId}]`;
    }
    if (action) {
        logMessage += ` [ACTION: ${action}]`;
    }
    
     if (userAgent) {
        logMessage += ` [UA: ${userAgent}]`;
    }
     if (ip) {
        logMessage += ` [UIP: ${ip}]`;
    }
    logMessage += ` ${message} `;

    if (errors && typeof errors === "object") {
      logMessage += ` >>>${JSON.stringify(errors)}<<<`;
    }
    if (stack) {
        logMessage += `\n${stack}`;
    }
    return logMessage;
})
)
const dailyFile = (foldername,filename) => {
    // console.log("LOG_LEVEL",LOG_LEVEL)
    return new DailyRotateFile({
            level:LOG_LEVEL,
            dirname: foldername,
            filename: `${filename}-%DATE%.log`,
            datePattern: 'YYYY-MM-DD',
            zippedArchive: true,
            maxSize: '20m',
            maxFiles: '14d'
        })
}
export const checkAuthLogger = createLogger({
    level: LOG_LEVEL,
    format: logFormat,
    transports:[
        new transports.Console({
            format: format.combine(
                format.colorize({ all: true }), 
                logFormat                  
            )
        }),
        
        
        dailyFile(securityDir,"security")
    ]
})
// console.log("checkAuthLogger",checkAuthLogger.level)
export const httpLogger = createLogger({
  level: LOG_LEVEL,
  format: logFormat,
  transports: [dailyFile(httpDir,"http.log")]
});

// logger.add(dailyFile(auditDir, "audit"));
winston.addColors(customLevels.colors);






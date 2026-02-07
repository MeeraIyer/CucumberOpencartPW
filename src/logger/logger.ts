import * as winston from 'winston';
import colors from '@colors/colors';

import dotenv from 'dotenv';
dotenv.config({ path: './env/.env'});

//Define the custom format
const myFormat = winston.format.printf((info: winston.Logform.TransformableInfo) => {
    const msg = String(info.message); // convert unknown → string
    let colorizedMessage = msg;

    switch (info.level) {
        case 'error':
            colorizedMessage = colors.red(msg);
            break;
        case 'warn':
            colorizedMessage = colors.yellow(msg);
            break;
        case 'info':
            colorizedMessage = colors.green(msg);
            break;
    }

    return `${info.timestamp} ${info.level}: ${colorizedMessage}`;
});

//Create a logger instance
const logger = winston.createLogger({
    level: process.env.LOG_LEVEL || 'info',
    format: winston.format.combine(
        winston.format.timestamp(),
        myFormat
    ),
    transports: [
        new winston.transports.Console()
    ]
})

export default logger;
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendError = exports.sendSuccess = void 0;
const sendSuccess = (res, data, message = "Success", statusCode = 200) => {
    const response = {
        success: true,
        message,
        data,
    };
    return res.status(statusCode).json(response);
};
exports.sendSuccess = sendSuccess;
const sendError = (res, error, message = "Something went wrong", statusCode = 500) => {
    const response = {
        success: false,
        message: error?.message || message,
        statusCode,
        error: error?.details || error,
    };
    return res.status(statusCode).json(response);
};
exports.sendError = sendError;

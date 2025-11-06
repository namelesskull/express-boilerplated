"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function errorHandler(error, res) {
    const response = {
        success: false,
        message: error.message || "Something went wrong",
        statusCode: 500,
    };
    return res.status(response.statusCode).json(response);
}
exports.default = errorHandler;

"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const user_routes_1 = __importDefault(require("../modules/user/user.routes"));
const chat_routes_1 = __importDefault(require("../modules/chat/chat.routes"));
const express_1 = __importDefault(require("express"));
const app = (0, express_1.default)();
app.use("/users", user_routes_1.default);
app.use("/chat", chat_routes_1.default);
exports.default = app;

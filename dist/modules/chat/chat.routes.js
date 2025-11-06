"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const chat_controller_1 = require("./chat.controller");
const auth_1 = require("../../middlewares/auth");
const router = express_1.default.Router();
router.get("/conversations", auth_1.authMiddleware, chat_controller_1.getConversations);
exports.default = router;

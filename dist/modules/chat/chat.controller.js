"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getConversationDetail = exports.getConversations = void 0;
const error_1 = __importDefault(require("../../libs/error"));
const prisma_client_1 = __importDefault(require("../../libs/prisma-client"));
const response_1 = require("../../libs/response");
const getConversations = async (req, res) => {
    try {
        const userId = req.user.id;
        const conversations = await prisma_client_1.default.conversations.findMany({
            where: {
                userId,
            },
            select: {
                id: true,
                title: true,
            },
        });
        return (0, response_1.sendSuccess)(res, conversations);
    }
    catch (error) {
        return (0, error_1.default)(error, res);
    }
};
exports.getConversations = getConversations;
const getConversationDetail = async (req, res) => {
    try {
        const userId = req.user.id;
        const { conversationId } = req.params;
        if (!conversationId) {
            return (0, response_1.sendError)(res, { error: "conversationId required!" }, "conversationId required!", 401);
        }
        const conversation = await prisma_client_1.default.conversations.findFirst({
            where: {
                id: conversationId,
                userId,
            },
            include: {
                messages: true,
            },
        });
        return (0, response_1.sendSuccess)(res, conversation);
    }
    catch (error) {
        return (0, error_1.default)(error, res);
    }
};
exports.getConversationDetail = getConversationDetail;

"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.signIn = exports.signUp = void 0;
const error_1 = __importDefault(require("../../libs/error"));
const prisma_client_1 = __importDefault(require("../../libs/prisma-client"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const response_1 = require("../../libs/response");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const signUp = async (req, res) => {
    try {
        const { email, password } = req.body;
        const hashedPassword = await bcrypt_1.default.hash(password, 10);
        await prisma_client_1.default.user.create({
            data: {
                email,
                password: hashedPassword,
            },
        });
        return (0, response_1.sendSuccess)(res, { email });
    }
    catch (error) {
        return (0, error_1.default)(error, res);
    }
};
exports.signUp = signUp;
const signIn = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await prisma_client_1.default.user.findUnique({
            where: { email },
            select: { id: true, password: true },
        });
        if (!user) {
            return (0, response_1.sendError)(res, {}, "User Not Found", 404);
        }
        const isValid = await bcrypt_1.default.compare(password, user.password);
        if (!isValid) {
            return (0, response_1.sendError)(res, {}, "Password Wrong!", 401);
        }
        const payload = { email, id: user.id };
        const token = jsonwebtoken_1.default.sign(payload, process.env.JWT_SECRET, {
            expiresIn: "7d",
        });
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });
        return res.status(200);
    }
    catch (error) {
        (0, error_1.default)(error, res);
    }
};
exports.signIn = signIn;

"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const hello_1 = __importDefault(require("./routes/hello"));
const dotenv_1 = require("dotenv");
const morgan_1 = __importDefault(require("morgan"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const v1_1 = __importDefault(require("./version/v1"));
(0, dotenv_1.config)();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 8000;
app.use((0, morgan_1.default)("combined"));
app.use(express_1.default.json());
app.use("/hello", hello_1.default);
app.use((0, cookie_parser_1.default)());
app.get("/", (_, res) => {
    res.send("You suck at programming");
});
app.use("/v1", v1_1.default);
app.listen(PORT, () => {
    console.log(`:${PORT}`);
});

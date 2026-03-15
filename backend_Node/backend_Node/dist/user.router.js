"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = __importDefault(require("express"));
var user_controller_1 = require("./user.controller");
var userRouter = express_1.default.Router();
userRouter.route('/login').post(function (req, res) { return new user_controller_1.UserController().login(req, res); });
exports.default = userRouter;

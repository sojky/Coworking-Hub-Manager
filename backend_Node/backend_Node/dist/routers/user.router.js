"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = __importDefault(require("express"));
var user_controller_1 = require("../controllers/user.controller");
var userRouter = express_1.default.Router();
userRouter.route('/login').post(function (req, res) { return new user_controller_1.UserController().login(req, res); });
userRouter.route('/register').post(user_controller_1.upload.single('profileImage'), function (req, res) { return new user_controller_1.UserController().register(req, res); });
userRouter.route('/forgotPassword').post(function (req, res) { return new user_controller_1.UserController().requestPasswordReset(req, res); });
userRouter.route('/resetPassword').post(function (req, res) { return new user_controller_1.UserController().resetPassword(req, res); });
userRouter.route('/company/:maticniBroj').get(function (req, res) { return new user_controller_1.UserController().validateCompany(req, res); });
userRouter.route("/getAllUsers").get(function (req, res) { return new user_controller_1.UserController().getAllUsers(req, res); });
userRouter.route("/getUser/:kor_ime").get(function (req, res) { return new user_controller_1.UserController().getUser(req, res); });
userRouter.route('/update/:id').put(user_controller_1.upload.single('profileImage'), function (req, res) { return new user_controller_1.UserController().updateProfile(req, res); });
exports.default = userRouter;

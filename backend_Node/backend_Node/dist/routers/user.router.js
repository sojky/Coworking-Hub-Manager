"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = __importDefault(require("express"));
var jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
var user_controller_1 = require("../controllers/user.controller");
var userRouter = express_1.default.Router();
var JWT_SECRET = process.env.JWT_SECRET || 'supersecret';
var authMiddleware = function (req, res, next) {
    var authHeader = req.headers.authorization;
    if (!(authHeader === null || authHeader === void 0 ? void 0 : authHeader.startsWith('Bearer '))) {
        return res.status(401).json({ error: 'Nije autorizovan.' });
    }
    try {
        var token = authHeader.split(' ')[1];
        var decoded = jsonwebtoken_1.default.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    }
    catch (_a) {
        res.status(401).json({ error: 'Nevažeći token.' });
    }
};
userRouter.route('/login').post(function (req, res) { return new user_controller_1.UserController().login(req, res); });
userRouter.route('/register').post(user_controller_1.upload.single('profileImage'), function (req, res) { return new user_controller_1.UserController().register(req, res); });
userRouter.route('/forgotPassword').post(function (req, res) { return new user_controller_1.UserController().requestPasswordReset(req, res); });
userRouter.route('/resetPassword').post(function (req, res) { return new user_controller_1.UserController().resetPassword(req, res); });
userRouter.route('/company/:maticniBroj').get(function (req, res) { return new user_controller_1.UserController().validateCompany(req, res); });
userRouter.route("/getAllUsers").get(function (req, res) { return new user_controller_1.UserController().getAllUsers(req, res); });
userRouter.route("/getUser/:kor_ime").get(function (req, res) { return new user_controller_1.UserController().getUser(req, res); });
userRouter.route('/update/:id').put(user_controller_1.upload.single('profileImage'), function (req, res) { return new user_controller_1.UserController().updateProfile(req, res); });
userRouter.route('/updateStatus/:id').put(authMiddleware, function (req, res) { return new user_controller_1.UserController().updateUserStatus(req, res); });
userRouter.route('/adminUpdate/:id').put(authMiddleware, function (req, res) { return new user_controller_1.UserController().adminUpdateUser(req, res); });
userRouter.route('/delete/:id').delete(authMiddleware, function (req, res) { return new user_controller_1.UserController().deleteUser(req, res); });
userRouter.route('/reset-expiry/:token').get(function (req, res) { return new user_controller_1.UserController().getResetExpiry(req, res); });
exports.default = userRouter;

"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = __importDefault(require("express"));
var jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
var space_controller_1 = require("../controllers/space.controller");
var spaceRouter = express_1.default.Router();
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
spaceRouter.route('/getTop5').get(function (req, res) { return new space_controller_1.SpaceController().getTop5(req, res); });
spaceRouter.route('/getAllSpaces').get(function (req, res) { return new space_controller_1.SpaceController().getAllSpaces(req, res); });
spaceRouter.route('/update').put(authMiddleware, function (req, res) { return new space_controller_1.SpaceController().updateSpace(req, res); });
spaceRouter.route('/create').post(authMiddleware, function (req, res) { return new space_controller_1.SpaceController().createSpace(req, res); });
spaceRouter.route('/mySpaces').get(authMiddleware, function (req, res) { return new space_controller_1.SpaceController().getManagerSpaces(req, res); });
spaceRouter.route('/approve/:id').put(authMiddleware, function (req, res) { return new space_controller_1.SpaceController().approveSpace(req, res); });
spaceRouter.route('/getSpace/:id').get(function (req, res) { return new space_controller_1.SpaceController().getSpace(req, res); });
spaceRouter.route('/delete/:id').delete(authMiddleware, function (req, res) { return new space_controller_1.SpaceController().deleteSpace(req, res); });
exports.default = spaceRouter;

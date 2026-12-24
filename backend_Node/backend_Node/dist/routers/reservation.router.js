"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = __importDefault(require("express"));
var jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
var reservation_controller_1 = require("../controllers/reservation.controller");
var reservationRouter = express_1.default.Router();
var ctrl = new reservation_controller_1.ReservationController();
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
reservationRouter.route('/create').post(authMiddleware, function (req, res) { return new reservation_controller_1.ReservationController().createReservation(req, res); });
reservationRouter.route('/getMemberReservation/:memberId').get(function (req, res) { return new reservation_controller_1.ReservationController().getMemberReservations(req, res); });
reservationRouter.route('/updateReservation').put(function (req, res) { return new reservation_controller_1.ReservationController().updateReservation(req, res); });
reservationRouter.route('/getSpaceReservations/:spaceId').get(function (req, res) { return new reservation_controller_1.ReservationController().getSpaceReservations(req, res); });
reservationRouter.route('/confirmOrNoShow').put(authMiddleware, function (req, res) { return new reservation_controller_1.ReservationController().confirmOrNoShow(req, res); });
reservationRouter.route('/isBanned/:memberId/:spaceId').get(authMiddleware, function (req, res) { return new reservation_controller_1.ReservationController().isMemberBanned(req, res); });
reservationRouter.route('/getManagerReservations').get(authMiddleware, function (req, res) { return new reservation_controller_1.ReservationController().getManagerReservations(req, res); });
reservationRouter.route('/move').put(authMiddleware, function (req, res) { return new reservation_controller_1.ReservationController().moveReservation(req, res); });
exports.default = reservationRouter;

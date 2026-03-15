"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = __importDefault(require("express"));
var reservation_controller_1 = require("../controllers/reservation.controller");
var reservationRouter = express_1.default.Router();
var ctrl = new reservation_controller_1.ReservationController();
reservationRouter.route('/create').post(ctrl.createReservation);
reservationRouter.route('/getMemberReservation/:memberId').get(function (req, res) { return new reservation_controller_1.ReservationController().getMemberReservations(req, res); });
reservationRouter.route('/updateReservation').put(function (req, res) { return new reservation_controller_1.ReservationController().updateReservation(req, res); });
reservationRouter.route('/getSpaceReservations/:spaceId').get(function (req, res) { return new reservation_controller_1.ReservationController().getSpaceReservations(req, res); });
exports.default = reservationRouter;

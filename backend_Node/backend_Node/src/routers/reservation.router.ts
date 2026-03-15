import express from 'express';
import { ReservationController } from '../controllers/reservation.controller';

const reservationRouter = express.Router();
const ctrl = new ReservationController();

reservationRouter.route('/create').post(ctrl.createReservation);

reservationRouter.route('/getMemberReservation/:memberId').get(
    (req, res) => new ReservationController().getMemberReservations(req, res)
)

reservationRouter.route('/updateReservation').put(
    (req, res) => new ReservationController().updateReservation(req, res)
)

reservationRouter.route('/getSpaceReservations/:spaceId').get(
    (req, res) => new ReservationController().getSpaceReservations(req, res)
);

export default reservationRouter;
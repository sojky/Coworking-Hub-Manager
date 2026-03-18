import express from 'express';
import jwt from 'jsonwebtoken';
import { ReservationController } from '../controllers/reservation.controller';

const reservationRouter = express.Router();
const ctrl = new ReservationController();


const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';

const authMiddleware = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Nije autorizovan.' });
  }
  try {
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    (req as any).user = decoded;
    next();
  } catch {
    res.status(401).json({ error: 'Nevažeći token.' });
  }
};


reservationRouter.route('/create').post(
    authMiddleware,
    (req, res) => new ReservationController().createReservation(req, res)
);

reservationRouter.route('/getMemberReservation/:memberId').get(
    (req, res) => new ReservationController().getMemberReservations(req, res)
)

reservationRouter.route('/updateReservation').put(
    (req, res) => new ReservationController().updateReservation(req, res)
)

reservationRouter.route('/getSpaceReservations/:spaceId').get(
    (req, res) => new ReservationController().getSpaceReservations(req, res)
);

reservationRouter.route('/confirmOrNoShow').put(
    authMiddleware,
    (req, res) => new ReservationController().confirmOrNoShow(req, res)
);
 
// Provera bana (koristi member strana pre rezervacije)
reservationRouter.route('/isBanned/:memberId/:spaceId').get(
    authMiddleware,
    (req, res) => new ReservationController().isMemberBanned(req, res)
);
 
// Sve rezervacije menadžerovih prostora
reservationRouter.route('/getManagerReservations').get(
    authMiddleware,
    (req, res) => new ReservationController().getManagerReservations(req, res)
);
 
reservationRouter.route('/move').put(
     authMiddleware,
    (req, res) => new ReservationController().moveReservation(req, res)
 );


export default reservationRouter;
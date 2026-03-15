import Reservation from '../models/reservation';
import express from 'express';

export class ReservationController {
    
    createReservation = async (req: express.Request, res: express.Response) => {
        try {
            const newReservation = new Reservation(req.body);
            await newReservation.save();
            res.status(201).json(newReservation);
        } catch (err) {
            res.status(400).json({ error: 'Neuspešna rezervacija', details: err });
        }
    }

    getMemberReservations = async (req: express.Request, res: express.Response) => {
        try {
            Reservation.find({ memberId: req.params.memberId }).then(reservations=>{
            res.json(reservations);
            })
        } catch (err) {
            res.status(500).json({ error: 'Greška pri dohvatanju rezervacija' });
        }
    }

    updateReservation = async (req: express.Request, res: express.Response) => {
        try {
            Reservation.findOneAndUpdate({_id: req.body._id}, { status : req.body.status }, { new: true }).then(updated=>{
                res.json(updated)
            })
        } catch (err) {
            res.status(500).json({ error: 'Greška pri ažuriranju statusa' });
        }
    }

    getSpaceReservations = async (req: express.Request, res: express.Response) => {
    try {
        const reservations = await Reservation.find({ spaceId: req.params.spaceId });
        res.json(reservations);
    } catch (err) {
        res.status(500).json({ error: 'Greška pri dohvatanju rezervacija prostora.' });
    }
}
}
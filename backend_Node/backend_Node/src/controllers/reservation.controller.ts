import Reservation from '../models/reservation';
import express from 'express';

export class ReservationController {
    
createReservation = async (req: express.Request, res: express.Response) => {
  try {
    const { _id, ...data } = req.body;

    const memberId = (req as any).user?.id;
    if (!memberId) {
      return res.status(401).json({ error: 'Korisnik nije autentifikovan.' });
    }
    
    const spaceId  = data.spaceId;
    if (!spaceId) {
      return res.status(400).json({ error: 'Prostor nije naveden.' });
    }

    const Penalty = (await import('../models/penalty')).default;
    const Space   = (await import('../models/space')).default;

    const space = await Space.findById(spaceId);
    if (!space) return res.status(404).json({ error: 'Prostor nije pronađen.' });

    const penaltyCount = await Penalty.countDocuments({ memberId: memberId.toString(), spaceId: spaceId.toString() });
    if (penaltyCount >= space.penaltyLimit) {
      return res.status(403).json({
        error: `Nije moguće rezervisati "${space.name}". Dostigli ste maksimalan broj penala (${penaltyCount}/${space.penaltyLimit}).`,
        banned: true,
        penaltyCount,
        penaltyLimit: space.penaltyLimit
      });
    }

    const reservationData = {
      ...data,
      memberId,
      status: data.status || 'pending',
      createdAt: data.createdAt || new Date()
    };

    const newReservation = new Reservation(reservationData);
    await newReservation.save();

    res.status(201).json(newReservation);
  } catch (err: any) {
    console.error('Greška pri čuvanju rezervacije:', err);
    res.status(400).json({
      error: 'Neuspešna rezervacija',
      details: err.message || err
    });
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

    confirmOrNoShow = async (req: express.Request, res: express.Response) => {
  try {
    const { reservationId, action } = req.body;
 
    if (!['confirmed', 'no_show'].includes(action)) {
      return res.status(400).json({ error: 'Nevažeća akcija.' });
    }
 
    const Reservation = (await import('../models/reservation')).default;
    const reservation = await Reservation.findById(reservationId);
    if (!reservation) return res.status(404).json({ error: 'Rezervacija nije pronađena.' });
 
    const now = new Date();
    const start = new Date(reservation.from);
    const diffMin = (now.getTime() - start.getTime()) / 60000;
    if (diffMin < 10) {
      return res.status(400).json({ error: 'Termin mora biti počeo pre najmanje 10 minuta.' });
    }
 
    reservation.status = action;
    await reservation.save();
 
    if (action === 'no_show') {
      const Penalty = (await import('../models/penalty')).default;
      const Space   = (await import('../models/space')).default;
 
      await Penalty.create({
        memberId:      reservation.memberId,
        spaceId:       reservation.spaceId,
        reservationId: reservation._id
      });
 
      const penaltyCount = await Penalty.countDocuments({
        memberId: reservation.memberId,
        spaceId:  reservation.spaceId
      });
 
      const space = await Space.findById(reservation.spaceId);
      if (!space) return res.json({ reservation, banned: false });
 
      const isBanned = penaltyCount >= space.penaltyLimit;
 
      return res.json({
        reservation,
        banned: isBanned,
        penaltyCount,
        penaltyLimit: space.penaltyLimit,
        message: isBanned
          ? `Član je dostigao ${penaltyCount}/${space.penaltyLimit} penala i više ne može koristiti prostor "${space.name}".`
          : `Penal dodat. Trenutno: ${penaltyCount}/${space.penaltyLimit}.`
      });
    }
 
    res.json({ reservation, banned: false });
 
  } catch (err) {
    console.error('confirmOrNoShow error:', err);
    res.status(500).json({ error: 'Greška na serveru.' });
  }
    };

isMemberBanned = async (req: express.Request, res: express.Response) => {
  try {
    const { memberId, spaceId } = req.params;
 
    const Penalty = (await import('../models/penalty')).default;
    const Space   = (await import('../models/space')).default;
 
    const space = await Space.findById(spaceId);
    if (!space) return res.status(404).json({ error: 'Prostor nije pronađen.' });
 
    const penaltyCount = await Penalty.countDocuments({ memberId, spaceId });
    const isBanned = penaltyCount >= space.penaltyLimit;
 
    res.json({ isBanned, penaltyCount, penaltyLimit: space.penaltyLimit });
  } catch (err) {
    res.status(500).json({ error: 'Greška na serveru.' });
  }
};

getManagerReservations = async (req: express.Request, res: express.Response) => {
  try {
    const managerId = (req as any).user?.id;
    if (!managerId) return res.status(401).json({ error: 'Nije autorizovan.' });
 
    const Space = (await import('../models/space')).default;
    const spaces = await Space.find({ managerId });
    const spaceIds = spaces.map((s: any) => s._id);
 
    const Reservation = (await import('../models/reservation')).default;
    const reservations = await Reservation.find({ spaceId: { $in: spaceIds } })
      .sort({ from: 1 });
 
    res.json(reservations);
  } catch (err) {
    res.status(500).json({ error: 'Greška na serveru.' });
  }
};

moveReservation = async (req: express.Request, res: express.Response) => {
  try {
    const { reservationId, from, to } = req.body;
    const managerId = (req as any).user?.id;
 
    const Reservation = (await import('../models/reservation')).default;
    const Space = (await import('../models/space')).default;
 
    const reservation = await Reservation.findById(reservationId);
    if (!reservation) return res.status(404).json({ error: 'Rezervacija nije pronađena.' });
 
    const space = await Space.findOne({ _id: reservation.spaceId, managerId });
    if (!space) return res.status(403).json({ error: 'Nemate pravo da menjate ovu rezervaciju.' });
 
    if (reservation.status === 'cancelled') {
      return res.status(400).json({ error: 'Otkazana rezervacija ne može biti pomerena.' });
    }
 
    const newFrom = new Date(from);
    const newTo   = new Date(to);
 
    const conflict = await Reservation.findOne({
      _id:         { $ne: reservationId },
      spaceId:     reservation.spaceId,
      elementName: reservation.elementName,
      elementType: reservation.elementType,
      status:      { $ne: 'cancelled' },
      from: { $lt: newTo },
      to:   { $gt: newFrom }
    });
 
    if (conflict) {
      return res.status(400).json({ error: 'Odabrani termin se preklapa sa postojećom rezervacijom.' });
    }
 
    const updated = await Reservation.findByIdAndUpdate(
      reservationId,
      { from: newFrom, to: newTo },
      { new: true }
    );
 
    res.json(updated);
  } catch (err) {
    console.error('moveReservation error:', err);
    res.status(500).json({ error: 'Greška na serveru.' });
  }
};

}
import Space from '../models/space';
import express from 'express';

export class SpaceController{
    getTop5=async (req: express.Request, res: express.Response) => {
        try {
            const topSpaces = await Space.find({ 
                isActive: true, 
                isApproved: true 
            })
            .sort({ likes: -1 })
            .limit(5);

            res.json(topSpaces);
        } catch (err) {
            console.error('Error fetching top spaces:', err);
            res.status(500).json({ error: 'Greška pri učitavanju top 5 prostora.' });
        }
    }

    getAllSpaces=async (req: express.Request, res: express.Response) => {
        try {
           Space.find({}).then(spaces=>{
            res.json(spaces)
           })
        } catch (err) {
            console.error('Error fetching top spaces:', err);
            res.status(500).json({ error: 'Greška pri učitavanju top 5 prostora.' });
        }
    }

    getSpace = async (req: express.Request, res: express.Response) => {
        try {
            const id = req.params.id; 
            
            const space = await Space.findById(id); 
            
            if (!space) {
                return res.status(404).json({ error: 'Prostor nije pronađen.' });
            }
            
            res.json(space);
        } catch (err) {
            console.error('Error fetching space:', err);
            res.status(500).json({ error: 'Greška pri učitavanju prostora.' });
        }
    }

    createSpace = async (req: express.Request, res: express.Response) => {
    try {
      const {
        name, city, address, description, pricePerHour, penaltyLimit,
        openSpace, offices, conferenceRooms
      } = req.body;
 
      const managerId = (req as any).user?.id;
      if (!managerId) return res.status(401).json({ error: 'Nije autorizovan.' });
 
      // Validacija obaveznih polja
      if (!name || !city || !address || !description || !pricePerHour || !penaltyLimit) {
        return res.status(400).json({ error: 'Sva osnovna polja su obavezna.' });
      }
 
      // openSpace mora postojati
      if (!openSpace || typeof openSpace.numberOfDesks !== 'number' || openSpace.numberOfDesks < 1) {
        return res.status(400).json({ error: 'Otvoreni radni prostor sa brojem stolova je obavezan.' });
      }
 
      // Provera jedinstvenih naziva kancelarija
      if (offices && offices.length > 0) {
        const officeNames = offices.map((o: any) => o.name);
        const uniqueOfficeNames = new Set(officeNames);
        if (uniqueOfficeNames.size !== officeNames.length) {
          return res.status(400).json({ error: 'Nazivi kancelarija moraju biti jedinstveni.' });
        }
      }
 
      // Provera jedinstvenih naziva konferencijskih sala + max 300 karaktera za equipment
      if (conferenceRooms && conferenceRooms.length > 0) {
        const roomNames = conferenceRooms.map((r: any) => r.name);
        const uniqueRoomNames = new Set(roomNames);
        if (uniqueRoomNames.size !== roomNames.length) {
          return res.status(400).json({ error: 'Nazivi konferencijskih sala moraju biti jedinstveni.' });
        }
        for (const room of conferenceRooms) {
          if (room.equipment && room.equipment.length > 300) {
            return res.status(400).json({ error: `Opis opreme za salu "${room.name}" ne sme biti duži od 300 karaktera.` });
          }
        }
      }
 
      const User = (await import('../models/users')).default;
      const manager = await User.findById(managerId);
      if (!manager || (manager as any).role !== 'manager') {
        return res.status(403).json({ error: 'Samo menadžer može kreirati prostor.' });
      }
 
      const newSpace = new Space({
        name, city, address, description,
        companyName: (manager as any).company?.name ?? '',
        managerId,
        pricePerHour: Number(pricePerHour),
        penaltyLimit: Number(penaltyLimit),
        openSpace: { numberOfDesks: Number(openSpace.numberOfDesks) },
        offices: offices ?? [],
        conferenceRooms: conferenceRooms ?? [],
        isActive: true,
        isApproved: false,
        likes: 0,
        dislikes: 0,
        images: []
      });
 
      await newSpace.save();
      res.status(201).json(newSpace);
 
    } catch (err: any) {
      console.error('createSpace error:', err);
      res.status(500).json({ error: 'Greška na serveru.' });
    }
  };
 
  updateSpace = async (req: express.Request, res: express.Response) => {
    try {
      const { id } = req.params;
      const managerId = (req as any).user?.id;
 
      const space = await Space.findById(id);
      if (!space) return res.status(404).json({ error: 'Prostor nije pronađen.' });
      if (space.managerId.toString() !== managerId) {
        return res.status(403).json({ error: 'Nije vaš prostor.' });
      }
 
      const { name, city, address, description, pricePerHour, penaltyLimit, offices, conferenceRooms } = req.body;
 
      if (offices && offices.length > 0) {
        const names = offices.map((o: any) => o.name);
        if (new Set(names).size !== names.length)
          return res.status(400).json({ error: 'Nazivi kancelarija moraju biti jedinstveni.' });
      }
      if (conferenceRooms && conferenceRooms.length > 0) {
        const names = conferenceRooms.map((r: any) => r.name);
        if (new Set(names).size !== names.length)
          return res.status(400).json({ error: 'Nazivi sala moraju biti jedinstveni.' });
        for (const room of conferenceRooms) {
          if (room.equipment?.length > 300)
            return res.status(400).json({ error: `Opis opreme za salu "${room.name}" ne sme biti duži od 300 karaktera.` });
        }
      }
 
      const updated = await Space.findByIdAndUpdate(id, {
        name, city, address, description,
        pricePerHour: Number(pricePerHour),
        penaltyLimit: Number(penaltyLimit),
        offices: offices ?? space.offices,
        conferenceRooms: conferenceRooms ?? space.conferenceRooms
      }, { new: true });
 
      res.json(updated);
    } catch (err) {
      res.status(500).json({ error: 'Greška na serveru.' });
    }
  };
 
  getManagerSpaces = async (req: express.Request, res: express.Response) => {
    try {
      const managerId = (req as any).user?.id;
      const spaces = await Space.find({ managerId });
      res.json(spaces);
    } catch (err) {
      res.status(500).json({ error: 'Greška na serveru.' });
    }
  };

  approveSpace = async (req: express.Request, res: express.Response) => {
  try {
    const { id } = req.params;
    const updated = await Space.findByIdAndUpdate(id, { isApproved: true }, { new: true });
    if (!updated) return res.status(404).json({ error: 'Prostor nije pronadjen.' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Greska na serveru.' });
  }
};
 
deleteSpace = async (req: express.Request, res: express.Response) => {
  try {
    const { id } = req.params;
    await Space.findByIdAndDelete(id);
    res.json({ message: 'Prostor obrisan.' });
  } catch (err) {
    res.status(500).json({ error: 'Greska na serveru.' });
  }
};
}
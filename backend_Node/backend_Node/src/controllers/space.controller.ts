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

    
}
import mongoose, { Schema } from 'mongoose';

const ReservationSchema = new Schema({
    memberId: { type: Schema.Types.ObjectId, ref: 'User', required: true }, // Referenca na korisnika
    spaceId: { type: Schema.Types.ObjectId, ref: 'Space', required: true }, // Referenca na prostor
    elementType: { 
        type: String, 
        enum: ['openSpace', 'office', 'conferenceRoom'], 
        required: true 
    }, // Tip elementa koji se rezerviše
    elementName: { type: String, required: true }, // Naziv (npr. "Kancelarija A1")
    from: { type: Date, required: true }, // Početak rezervacije
    to: { type: Date, required: true }, // Kraj rezervacije
    status: { 
        type: String, 
        enum: ['pending', 'confirmed', 'no_show', 'cancelled'], 
        default: 'pending' 
    }, // Status rezervacije
    createdAt: { type: Date, default: Date.now } // Vreme kreiranja zahteva
});

export default mongoose.model('Reservation', ReservationSchema, 'rezervacije');
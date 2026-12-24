import mongoose, { Schema } from 'mongoose';

const ReservationSchema = new Schema({
    memberId: { type: Schema.Types.ObjectId, ref: 'User', required: true }, 
    spaceId: { type: Schema.Types.ObjectId, ref: 'Space', required: true }, 
    elementType: { 
        type: String, 
        enum: ['openSpace', 'office', 'conferenceRoom'], 
        required: true 
    }, 
    elementName: { type: String, required: true },
    from: { type: Date, required: true }, 
    to: { type: Date, required: true }, 
    status: { 
        type: String, 
        enum: ['pending', 'confirmed', 'no_show', 'cancelled'], 
        default: 'pending' 
    }, 
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Reservation', ReservationSchema, 'rezervacije');
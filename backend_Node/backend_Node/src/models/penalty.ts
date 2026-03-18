// models/penalty.ts
import mongoose, { Schema } from 'mongoose';

const PenaltySchema = new Schema({
  memberId:      { type: Schema.Types.ObjectId, ref: 'User',        required: true },
  spaceId:       { type: Schema.Types.ObjectId, ref: 'Space',       required: true },
  reservationId: { type: Schema.Types.ObjectId, ref: 'Reservation', required: true },
  createdAt:     { type: Date, default: Date.now }
});

export default mongoose.model('Penalty', PenaltySchema, 'penali');
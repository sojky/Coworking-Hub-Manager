import mongoose, { Schema, Document } from 'mongoose';

const OfficeSchema = new Schema({
    name: { type: String, required: true },
    numberOfDesks: { type: Number, required: true }
}, { _id: false });


const ConferenceRoomSchema = new Schema({
    name: { type: String, required: true },
    equipment: { type: String, required: true }
}, { _id: false });

const SpaceSchema = new Schema({
    name: { type: String, required: true },
    city: { type: String, required: true },
    address: { type: String, required: true },
    description: { type: String, required: true },
    companyName: { type: String, required: true },
    managerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    pricePerHour: { type: Number, required: true },
    penaltyLimit: { type: Number, required: true },
    isActive: { type: Boolean, default: true },
    isApproved: { type: Boolean, default: false },
    likes: { type: Number, default: 0 },
    dislikes: { type: Number, default: 0 },
    images: [{ type: String }],
    openSpace: {
        numberOfDesks: { type: Number, required: true }
    },
    offices: [OfficeSchema],
    conferenceRooms: [ConferenceRoomSchema],
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Space', SpaceSchema, 'prostori');
import mongoose, { Schema } from 'mongoose';

const ReviewSchema = new Schema({
    memberId:       { type: Schema.Types.ObjectId, ref: 'User', required: true },
    memberUsername: { type: String, required: true },
    spaceId:        { type: Schema.Types.ObjectId, ref: 'Space', required: true },
    type:           { type: String, enum: ['like', 'dislike'], required: true },
    comment:        { type: String, default: '' },
    createdAt:      { type: Date, default: Date.now }
});

export default mongoose.model('Review', ReviewSchema, 'recenzije');
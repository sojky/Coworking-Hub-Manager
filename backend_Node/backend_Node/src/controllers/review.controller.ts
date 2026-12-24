import express from 'express';
import Review from '../models/review';
import Reservation from '../models/reservation';
import Space from '../models/space';

export class ReviewController {

    getSpaceReviews = async (req: express.Request, res: express.Response) => {
        try {
            const reviews = await Review.find({ spaceId: req.params.spaceId })
                .sort({ createdAt: -1 })
                .limit(10);
            res.json(reviews);
        } catch (err) {
            res.status(500).json({ error: 'Greška pri dohvatanju recenzija.' });
        }
    }

    addReview = async (req: express.Request, res: express.Response) => {
        try {
            const { memberId, memberUsername, spaceId, type, comment } = req.body;

            const confirmedReservations = await Reservation.find({
                memberId, spaceId, status: 'confirmed'
            });

            if (confirmedReservations.length === 0) {
                return res.status(403).json({
                    error: 'Možete ostaviti recenziju samo za prostore u kojima ste imali potvrđenu rezervaciju.'
                });
            }

            const existingReviews = await Review.countDocuments({ memberId, spaceId });

            if (existingReviews >= confirmedReservations.length) {
                return res.status(403).json({
                    error: `Dostigli ste limit recenzija (${confirmedReservations.length}) za ovaj prostor.`
                });
            }

            const review = new Review({ memberId, memberUsername, spaceId, type, comment });
            await review.save();

            const inc = type === 'like' ? { likes: 1 } : { dislikes: 1 };
            await Space.findByIdAndUpdate(spaceId, { $inc: inc });

            res.status(201).json(review);
        } catch (err) {
            res.status(500).json({ error: 'Greška pri dodavanju recenzije.' });
        }
    }

    getMemberReviewStatus = async (req: express.Request, res: express.Response) => {
        try {
            const { memberId, spaceId } = req.params;

            const confirmedCount = await Reservation.countDocuments({
                memberId, spaceId, status: 'confirmed'
            });

            const reviewCount = await Review.countDocuments({ memberId, spaceId });

            res.json({
                confirmedCount,
                reviewCount,
                canReview: reviewCount < confirmedCount
            });
        } catch (err) {
            res.status(500).json({ error: 'Greška.' });
        }
    }
}
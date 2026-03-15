import express from 'express';
import Review from '../models/review';
import Reservation from '../models/reservation';
import Space from '../models/space';

export class ReviewController {

    // Dohvati poslednjih 10 recenzija za prostor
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

    // Dodaj recenziju (lajk/dislajk + komentar)
    addReview = async (req: express.Request, res: express.Response) => {
        try {
            const { memberId, memberUsername, spaceId, type, comment } = req.body;

            // 1. Mora imati bar jednu potvrdjenu rezervaciju
            const confirmedReservations = await Reservation.find({
                memberId, spaceId, status: 'confirmed'
            });

            if (confirmedReservations.length === 0) {
                return res.status(403).json({
                    error: 'Možete ostaviti recenziju samo za prostore u kojima ste imali potvrđenu rezervaciju.'
                });
            }

            // 2. Broj recenzija ne sme biti veci od broja potvrdjenih rezervacija
            const existingReviews = await Review.countDocuments({ memberId, spaceId });

            if (existingReviews >= confirmedReservations.length) {
                return res.status(403).json({
                    error: `Dostigli ste limit recenzija (${confirmedReservations.length}) za ovaj prostor.`
                });
            }

            // 3. Kreiraj recenziju
            const review = new Review({ memberId, memberUsername, spaceId, type, comment });
            await review.save();

            // 4. Azuriraj likes/dislikes na Space dokumentu
            const inc = type === 'like' ? { likes: 1 } : { dislikes: 1 };
            await Space.findByIdAndUpdate(spaceId, { $inc: inc });

            res.status(201).json(review);
        } catch (err) {
            res.status(500).json({ error: 'Greška pri dodavanju recenzije.' });
        }
    }

    // Koliko recenzija clan moze jos da ostavi za ovaj prostor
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
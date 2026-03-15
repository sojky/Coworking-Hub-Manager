import express from 'express';
import { ReviewController } from '../controllers/review.controller';

const reviewRouter = express.Router();

reviewRouter.route('/getSpaceReviews/:spaceId').get(
    (req, res) => new ReviewController().getSpaceReviews(req, res)
);

reviewRouter.route('/add').post(
    (req, res) => new ReviewController().addReview(req, res)
);

reviewRouter.route('/status/:memberId/:spaceId').get(
    (req, res) => new ReviewController().getMemberReviewStatus(req, res)
);

export default reviewRouter;
import express from 'express';
import { SpaceController } from '../controllers/space.controller';

const spaceRouter = express.Router();

spaceRouter.route('/getTop5').get(
    (req, res) => new SpaceController().getTop5(req, res)
);

spaceRouter.route('/getAllSpaces').get(
    (req, res) => new SpaceController().getAllSpaces(req, res)
);

spaceRouter.route('/getSpace/:id').get(
    (req, res) => new SpaceController().getSpace(req, res)
);


export default spaceRouter;
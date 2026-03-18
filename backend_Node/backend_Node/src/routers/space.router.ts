import express from 'express';
import jwt from 'jsonwebtoken';
import { SpaceController } from '../controllers/space.controller';

const spaceRouter = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';

const authMiddleware = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Nije autorizovan.' });
  }
  try {
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    (req as any).user = decoded;
    next();
  } catch {
    res.status(401).json({ error: 'Nevažeći token.' });
  }
};

spaceRouter.route('/getTop5').get(
    (req, res) => new SpaceController().getTop5(req, res)
);

spaceRouter.route('/getAllSpaces').get(
    (req, res) => new SpaceController().getAllSpaces(req, res)
);

spaceRouter.route('/update').put(
     authMiddleware,
    (req, res) => new SpaceController().updateSpace(req, res)
);

spaceRouter.route('/create').post(
     authMiddleware,
    (req, res) => new SpaceController().createSpace(req, res)
);

spaceRouter.route('/mySpaces').get(
     authMiddleware,
    (req, res) => new SpaceController().getManagerSpaces(req, res)
);

spaceRouter.route('/approve/:id').put(
  authMiddleware,
  (req, res) => new SpaceController().approveSpace(req, res)
);

spaceRouter.route('/getSpace/:id').get(
  (req, res) => new SpaceController().getSpace(req, res)
);

spaceRouter.route('/delete/:id').delete(
  authMiddleware,
  (req, res) => new SpaceController().deleteSpace(req, res)
);


export default spaceRouter;
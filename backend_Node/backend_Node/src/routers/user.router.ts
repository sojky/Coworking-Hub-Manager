import express from 'express';
import jwt from 'jsonwebtoken';
import { upload, UserController } from '../controllers/user.controller';


const userRouter = express.Router();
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

userRouter.route('/login').post(
    (req, res) => new UserController().login(req, res)
);

userRouter.route('/register').post(
    upload.single('profileImage'),
    (req, res) => new UserController().register(req, res)
);

userRouter.route('/forgotPassword').post(
    (req, res) => new UserController().requestPasswordReset(req, res)
);

userRouter.route('/resetPassword').post(
    (req, res) => new UserController().resetPassword(req, res)
);

userRouter.route('/company/:maticniBroj').get(
    (req, res) => new UserController().validateCompany(req, res)
);

userRouter.route("/getAllUsers").get(
    (req,res) => new UserController().getAllUsers(req, res)
)

userRouter.route("/getUser/:kor_ime").get(
    (req,res) => new UserController().getUser(req, res)
)

userRouter.route('/update/:id').put(
    upload.single('profileImage'), 
    (req,res) => new UserController().updateProfile(req, res)
);

userRouter.route('/updateStatus/:id').put(
    authMiddleware,
    (req, res) => new UserController().updateUserStatus(req, res)
);

userRouter.route('/adminUpdate/:id').put(
    authMiddleware, 
    (req, res) => new UserController().adminUpdateUser(req, res)
);

userRouter.route('/delete/:id').delete(
    authMiddleware, 
    (req, res) => new UserController().deleteUser(req, res)
);

userRouter.route('/reset-expiry/:token').get(
     (req, res) => new UserController().getResetExpiry(req,res)
    );

export default userRouter;
import express from 'express';
import { upload, UserController } from '../controllers/user.controller';


const userRouter = express.Router();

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

export default userRouter;
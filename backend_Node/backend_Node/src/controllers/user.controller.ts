import express from 'express';
import jwt from 'jsonwebtoken';
import multer from 'multer';
import path from 'path';
import User from '../models/users';
import bcrypt from 'bcrypt';
import * as crypto from 'crypto';

const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (_req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  }
});

export const upload = multer({
  storage,
  fileFilter: (_req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png'];
    if (!allowed.includes(file.mimetype)) {
      return cb(new Error('Dozvoljeni formati su JPG i PNG.'));
    }
    cb(null, true);
  },
  limits: { fileSize: 2 * 1024 * 1024 }
});

export class UserController {

register = async (req: express.Request, res: express.Response) => {
  try {
    const { 
      username, password, firstName, lastName, phone, email, role, 
      companyName, companyAddress, maticniBroj, pib 
    } = req.body;

    if (!username || !password || !email) {
      return res.status(400).json({ error: 'Korisničko ime, lozinka i email su obavezni.' });
    }

    if (role === 'manager') {
      if (!companyName || !companyAddress || !maticniBroj || !pib) {
        return res.status(400).json({ error: 'Svi podaci o firmi su obavezni za menadžera.' });
      }

      if (!/^[0-9]{8}$/.test(maticniBroj)) {
        return res.status(400).json({ error: 'Matični broj mora imati tačno 8 cifara.' });
      }

      if (!/^[1-9][0-9]{8}$/.test(pib)) {
        return res.status(400).json({ error: 'PIB mora imati 9 cifara i ne može počinjati cifrom 0.' });
      }

      const existingCompanyUsers = await User.find({ 'company.maticniBroj': maticniBroj });
      if (existingCompanyUsers.length > 0) {
        const existingCompany: any = (existingCompanyUsers[0] as any)?.company;

        if (existingCompany && (existingCompany.name !== companyName || existingCompany.address !== companyAddress || existingCompany.pib !== pib)) {
          return res.status(400).json({ error: 'Matični broj je već u upotrebi za drugu firmu.' });
        }

        const managerCount = existingCompanyUsers.filter((u: any) => (u as any).role === 'manager').length;
        if (managerCount >= 2) {
          return res.status(400).json({ error: 'Ova firma već ima dva menadžera. Ne možete registrovati trećeg.' });
        }
      }
    }

    const existingUser = await User.findOne({ $or: [{ username }, { email }] });
    if (existingUser) {
      return res.status(400).json({ error: 'Korisničko ime ili e-mail je već zauzeto.' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const userData: any = {
      username: username.trim(),
      password: hashedPassword, 
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      phone: phone ? phone.trim() : '',
      email: email.toLowerCase().trim(),
      role: role || 'member',
      status: 'pending',
      profileImage: req.file ? req.file.filename : 'default.png',
      resetPasswordToken: null,
      resetPasswordExpires: null
    };

    if (role === 'manager') {
      userData.company = { 
        name: companyName, 
        address: companyAddress, 
        maticniBroj, 
        pib 
      };
    }

    const newUser = new User(userData);
    await newUser.save();

    res.status(201).json({ message: 'Zahtev za registraciju je primljen.' });

  } catch (err: any) {
    console.error('Register error:', err);
    
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: 'Podaci nisu validni: ' + err.message });
    }
    
    res.status(500).json({ error: 'Greška na serveru.' });
  }
};

validateCompany = async (req: express.Request, res: express.Response) => {
  try {
    const rawMaticniBroj = req.params.maticniBroj;
    const maticniBroj = Array.isArray(rawMaticniBroj) ? rawMaticniBroj[0] : rawMaticniBroj;

    if (!/^[0-9]{8}$/.test(maticniBroj)) {
      return res.status(400).json({ error: 'Matični broj mora imati tačno 8 cifara.' });
    }

    const existingCompanyUsers = await User.find({ 'company.maticniBroj': maticniBroj });

    if (existingCompanyUsers.length === 0) {
      return res.json({ exists: false });
    }

    const existingCompany: any = (existingCompanyUsers[0] as any)?.company;
    const managersCount = existingCompanyUsers.filter((u: any) => (u as any).role === 'manager').length;

    return res.json({
      exists: true,
      company: {
        name: existingCompany?.name,
        address: existingCompany?.address,
        maticniBroj: existingCompany?.maticniBroj,
        pib: existingCompany?.pib,
      },
      managersCount,
    });
  } catch (err) {
    console.error('Validate company error:', err);
    res.status(500).json({ error: 'Greška na serveru pri validaciji firme.' });
  }
};

  login = async (req: express.Request, res: express.Response) => {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).json({ error: 'Unesite korisničko ime i lozinku.' });
      }

      const user = await User.findOne({ username });

      if (!user) {
        return res.status(401).json({ error: 'Pogrešno korisničko ime ili lozinka.' });
      }

      if ((user as any).status !== 'active') {
        return res.status(403).json({ error: 'Nalog još nije odobren od strane administratora.' });
      }

      const match = await (user as any).comparePassword(password);
      if (!match) {
        return res.status(401).json({ error: 'Pogrešno korisničko ime ili lozinka.' });
      }

      const token = jwt.sign(
        { id: user._id, username: user.username, role: user.role },
        JWT_SECRET,
        { expiresIn: '1h' }
      );

      const userObj = user.toObject();
      delete (userObj as any).password;

      res.json({ user: userObj, token });

    } catch (err) {
      console.error('Login error:', err);
      res.status(500).json({ error: 'Greška na serveru.' });
    }
  };

  requestPasswordReset = async (req: express.Request, res: express.Response) => {
  const { identifier } = req.body;
  const user = await User.findOne({ $or: [{ username: identifier }, { email: identifier }] });
  
  if (!user) return res.status(404).json({ error: 'Korisnik nije pronađen.' });

  const token = crypto.randomBytes(16).toString('hex');
  (user as any).resetPasswordToken = token;
  user.resetPasswordExpires = new Date(Date.now() + 30 * 60 * 1000);
  await user.save();

  res.json({ message: 'Zahtev prihvaćen', resetLink: `/resetPassword/${token}` });
};

resetPassword = async (req: express.Request, res: express.Response) => {
  const { token, newPassword } = req.body;

  const user = await User.findOne({ resetPasswordToken: token });

  if (!user || (user.resetPasswordExpires && user.resetPasswordExpires < new Date())) {
    return res.status(400).json({ error: 'Token je nevažeći ili je istekao.' });
  }

  const salt = await bcrypt.genSalt(10);
  (user as any).password = await bcrypt.hash(newPassword, salt);
  (user as any).resetPasswordToken = null;
  (user as any).resetPasswordExpires = null;
  
  await user.save();
  res.json({ message: 'Lozinka uspešno promenjena.' });
};

getAllUsers = async (req: express.Request, res: express.Response)=>{
  User.find({}).then(users=>{
    res.json(users);
  }).catch(err=>{
    console.log(err)
  })
}

getUser = async (req: express.Request, res: express.Response) => {
        try {
            const kor_ime = req.params.kor_ime;
            const user = await User.findOne({ username: kor_ime });

            if (!user) {
                return res.status(404).json({ message: 'Korisnik nije pronađen' });
            }
            res.json(user);
        } catch (err) {
            console.error('Greška pri dohvatanju korisnika:', err);
            res.status(500).json({ error: 'Interna serverska greška' });
        }
    }

    updateProfile = async (req: express.Request, res: express.Response) => {
  try {
    const { id } = req.params;
    const { firstName, lastName, email, phone } = req.body;

    const updateData: any = { firstName, lastName, email, phone };
    if (req.file) {
      updateData.profileImage = req.file.filename;
    }

    const updated = await User.findByIdAndUpdate(id, updateData, { new: true }).select('-password');
    if (!updated) return res.status(404).json({ error: 'Korisnik nije pronađen.' });

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Greška na serveru.' });
  }
};

updateUserStatus = async (req: express.Request, res: express.Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    if (!['active', 'pending', 'rejected'].includes(status)) {
      return res.status(400).json({ error: 'Nevazeci status.' });
    }
    const updated = await User.findByIdAndUpdate(id, { status }, { new: true }).select('-password');
    if (!updated) return res.status(404).json({ error: 'Korisnik nije pronadjen.' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Greska na serveru.' });
  }
};
 
adminUpdateUser = async (req: express.Request, res: express.Response) => {
  try {
    const { id } = req.params;
    const { firstName, lastName, email, phone, role, status } = req.body;
    const updated = await User.findByIdAndUpdate(
      id,
      { firstName, lastName, email, phone, role, status },
      { new: true }
    ).select('-password');
    if (!updated) return res.status(404).json({ error: 'Korisnik nije pronadjen.' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Greska na serveru.' });
  }
};
 
deleteUser = async (req: express.Request, res: express.Response) => {
  try {
    const { id } = req.params;
    await User.findByIdAndDelete(id);
    res.json({ message: 'Korisnik obrisan.' });
  } catch (err) {
    res.status(500).json({ error: 'Greska na serveru.' });
  }
};

getResetExpiry = async (req: express.Request, res: express.Response) => {
  try {
    const { token } = req.params;
    const user = await User.findOne({ resetPasswordToken: token });

    if (!user) {
      return res.status(404).json({ error: 'Token nije pronađen.' });
    }

    res.json({ resetPasswordExpires: user.resetPasswordExpires });
  } catch (err) {
    res.status(500).json({ error: 'Greška na serveru.' });
  }
};
 
}
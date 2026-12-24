"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserController = exports.upload = void 0;
var jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
var multer_1 = __importDefault(require("multer"));
var path_1 = __importDefault(require("path"));
var users_1 = __importDefault(require("../models/users"));
var bcrypt_1 = __importDefault(require("bcrypt"));
var crypto = __importStar(require("crypto"));
var JWT_SECRET = process.env.JWT_SECRET || 'supersecret';
var storage = multer_1.default.diskStorage({
    destination: 'uploads/',
    filename: function (_req, file, cb) {
        var unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
        cb(null, unique + path_1.default.extname(file.originalname));
    }
});
exports.upload = (0, multer_1.default)({
    storage: storage,
    fileFilter: function (_req, file, cb) {
        var allowed = ['image/jpeg', 'image/png'];
        if (!allowed.includes(file.mimetype)) {
            return cb(new Error('Dozvoljeni formati su JPG i PNG.'));
        }
        cb(null, true);
    },
    limits: { fileSize: 2 * 1024 * 1024 }
});
var UserController = /** @class */ (function () {
    function UserController() {
        var _this = this;
        this.register = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var _a, username, password, firstName, lastName, phone, email, role, companyName, companyAddress, maticniBroj, pib, existingCompanyUsers, existingCompany, managerCount, existingUser, salt, hashedPassword, userData, newUser, err_1;
            var _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        _c.trys.push([0, 7, , 8]);
                        _a = req.body, username = _a.username, password = _a.password, firstName = _a.firstName, lastName = _a.lastName, phone = _a.phone, email = _a.email, role = _a.role, companyName = _a.companyName, companyAddress = _a.companyAddress, maticniBroj = _a.maticniBroj, pib = _a.pib;
                        if (!username || !password || !email) {
                            return [2 /*return*/, res.status(400).json({ error: 'Korisničko ime, lozinka i email su obavezni.' })];
                        }
                        if (!(role === 'manager')) return [3 /*break*/, 2];
                        if (!companyName || !companyAddress || !maticniBroj || !pib) {
                            return [2 /*return*/, res.status(400).json({ error: 'Svi podaci o firmi su obavezni za menadžera.' })];
                        }
                        if (!/^[0-9]{8}$/.test(maticniBroj)) {
                            return [2 /*return*/, res.status(400).json({ error: 'Matični broj mora imati tačno 8 cifara.' })];
                        }
                        if (!/^[1-9][0-9]{8}$/.test(pib)) {
                            return [2 /*return*/, res.status(400).json({ error: 'PIB mora imati 9 cifara i ne može počinjati cifrom 0.' })];
                        }
                        return [4 /*yield*/, users_1.default.find({ 'company.maticniBroj': maticniBroj })];
                    case 1:
                        existingCompanyUsers = _c.sent();
                        if (existingCompanyUsers.length > 0) {
                            existingCompany = (_b = existingCompanyUsers[0]) === null || _b === void 0 ? void 0 : _b.company;
                            if (existingCompany && (existingCompany.name !== companyName || existingCompany.address !== companyAddress || existingCompany.pib !== pib)) {
                                return [2 /*return*/, res.status(400).json({ error: 'Matični broj je već u upotrebi za drugu firmu.' })];
                            }
                            managerCount = existingCompanyUsers.filter(function (u) { return u.role === 'manager'; }).length;
                            if (managerCount >= 2) {
                                return [2 /*return*/, res.status(400).json({ error: 'Ova firma već ima dva menadžera. Ne možete registrovati trećeg.' })];
                            }
                        }
                        _c.label = 2;
                    case 2: return [4 /*yield*/, users_1.default.findOne({ $or: [{ username: username }, { email: email }] })];
                    case 3:
                        existingUser = _c.sent();
                        if (existingUser) {
                            return [2 /*return*/, res.status(400).json({ error: 'Korisničko ime ili e-mail je već zauzeto.' })];
                        }
                        return [4 /*yield*/, bcrypt_1.default.genSalt(10)];
                    case 4:
                        salt = _c.sent();
                        return [4 /*yield*/, bcrypt_1.default.hash(password, salt)];
                    case 5:
                        hashedPassword = _c.sent();
                        userData = {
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
                                maticniBroj: maticniBroj,
                                pib: pib
                            };
                        }
                        newUser = new users_1.default(userData);
                        return [4 /*yield*/, newUser.save()];
                    case 6:
                        _c.sent();
                        res.status(201).json({ message: 'Zahtev za registraciju je primljen.' });
                        return [3 /*break*/, 8];
                    case 7:
                        err_1 = _c.sent();
                        console.error('Register error:', err_1);
                        if (err_1.name === 'ValidationError') {
                            return [2 /*return*/, res.status(400).json({ error: 'Podaci nisu validni: ' + err_1.message })];
                        }
                        res.status(500).json({ error: 'Greška na serveru.' });
                        return [3 /*break*/, 8];
                    case 8: return [2 /*return*/];
                }
            });
        }); };
        this.validateCompany = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var rawMaticniBroj, maticniBroj, existingCompanyUsers, existingCompany, managersCount, err_2;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 2, , 3]);
                        rawMaticniBroj = req.params.maticniBroj;
                        maticniBroj = Array.isArray(rawMaticniBroj) ? rawMaticniBroj[0] : rawMaticniBroj;
                        if (!/^[0-9]{8}$/.test(maticniBroj)) {
                            return [2 /*return*/, res.status(400).json({ error: 'Matični broj mora imati tačno 8 cifara.' })];
                        }
                        return [4 /*yield*/, users_1.default.find({ 'company.maticniBroj': maticniBroj })];
                    case 1:
                        existingCompanyUsers = _b.sent();
                        if (existingCompanyUsers.length === 0) {
                            return [2 /*return*/, res.json({ exists: false })];
                        }
                        existingCompany = (_a = existingCompanyUsers[0]) === null || _a === void 0 ? void 0 : _a.company;
                        managersCount = existingCompanyUsers.filter(function (u) { return u.role === 'manager'; }).length;
                        return [2 /*return*/, res.json({
                                exists: true,
                                company: {
                                    name: existingCompany === null || existingCompany === void 0 ? void 0 : existingCompany.name,
                                    address: existingCompany === null || existingCompany === void 0 ? void 0 : existingCompany.address,
                                    maticniBroj: existingCompany === null || existingCompany === void 0 ? void 0 : existingCompany.maticniBroj,
                                    pib: existingCompany === null || existingCompany === void 0 ? void 0 : existingCompany.pib,
                                },
                                managersCount: managersCount,
                            })];
                    case 2:
                        err_2 = _b.sent();
                        console.error('Validate company error:', err_2);
                        res.status(500).json({ error: 'Greška na serveru pri validaciji firme.' });
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.login = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var _a, username, password, user, match, token, userObj, err_3;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 3, , 4]);
                        _a = req.body, username = _a.username, password = _a.password;
                        if (!username || !password) {
                            return [2 /*return*/, res.status(400).json({ error: 'Unesite korisničko ime i lozinku.' })];
                        }
                        return [4 /*yield*/, users_1.default.findOne({ username: username })];
                    case 1:
                        user = _b.sent();
                        if (!user) {
                            return [2 /*return*/, res.status(401).json({ error: 'Pogrešno korisničko ime ili lozinka.' })];
                        }
                        if (user.status !== 'active') {
                            return [2 /*return*/, res.status(403).json({ error: 'Nalog još nije odobren od strane administratora.' })];
                        }
                        return [4 /*yield*/, user.comparePassword(password)];
                    case 2:
                        match = _b.sent();
                        if (!match) {
                            return [2 /*return*/, res.status(401).json({ error: 'Pogrešno korisničko ime ili lozinka.' })];
                        }
                        token = jsonwebtoken_1.default.sign({ id: user._id, username: user.username, role: user.role }, JWT_SECRET, { expiresIn: '1h' });
                        userObj = user.toObject();
                        delete userObj.password;
                        res.json({ user: userObj, token: token });
                        return [3 /*break*/, 4];
                    case 3:
                        err_3 = _b.sent();
                        console.error('Login error:', err_3);
                        res.status(500).json({ error: 'Greška na serveru.' });
                        return [3 /*break*/, 4];
                    case 4: return [2 /*return*/];
                }
            });
        }); };
        this.requestPasswordReset = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var identifier, user, token;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        identifier = req.body.identifier;
                        return [4 /*yield*/, users_1.default.findOne({ $or: [{ username: identifier }, { email: identifier }] })];
                    case 1:
                        user = _a.sent();
                        if (!user)
                            return [2 /*return*/, res.status(404).json({ error: 'Korisnik nije pronađen.' })];
                        token = crypto.randomBytes(16).toString('hex');
                        user.resetPasswordToken = token;
                        user.resetPasswordExpires = new Date(Date.now() + 30 * 60 * 1000);
                        return [4 /*yield*/, user.save()];
                    case 2:
                        _a.sent();
                        res.json({ message: 'Zahtev prihvaćen', resetLink: "/resetPassword/".concat(token) });
                        return [2 /*return*/];
                }
            });
        }); };
        this.resetPassword = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var _a, token, newPassword, user, salt, _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        _a = req.body, token = _a.token, newPassword = _a.newPassword;
                        return [4 /*yield*/, users_1.default.findOne({ resetPasswordToken: token })];
                    case 1:
                        user = _c.sent();
                        if (!user || (user.resetPasswordExpires && user.resetPasswordExpires < new Date())) {
                            return [2 /*return*/, res.status(400).json({ error: 'Token je nevažeći ili je istekao.' })];
                        }
                        return [4 /*yield*/, bcrypt_1.default.genSalt(10)];
                    case 2:
                        salt = _c.sent();
                        _b = user;
                        return [4 /*yield*/, bcrypt_1.default.hash(newPassword, salt)];
                    case 3:
                        _b.password = _c.sent();
                        user.resetPasswordToken = null;
                        user.resetPasswordExpires = null;
                        return [4 /*yield*/, user.save()];
                    case 4:
                        _c.sent();
                        res.json({ message: 'Lozinka uspešno promenjena.' });
                        return [2 /*return*/];
                }
            });
        }); };
        this.getAllUsers = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                users_1.default.find({}).then(function (users) {
                    res.json(users);
                }).catch(function (err) {
                    console.log(err);
                });
                return [2 /*return*/];
            });
        }); };
        this.getUser = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var kor_ime, user, err_4;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        kor_ime = req.params.kor_ime;
                        return [4 /*yield*/, users_1.default.findOne({ username: kor_ime })];
                    case 1:
                        user = _a.sent();
                        if (!user) {
                            return [2 /*return*/, res.status(404).json({ message: 'Korisnik nije pronađen' })];
                        }
                        res.json(user);
                        return [3 /*break*/, 3];
                    case 2:
                        err_4 = _a.sent();
                        console.error('Greška pri dohvatanju korisnika:', err_4);
                        res.status(500).json({ error: 'Interna serverska greška' });
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.updateProfile = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var id, _a, firstName, lastName, email, phone, updateData, updated, err_5;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 2, , 3]);
                        id = req.params.id;
                        _a = req.body, firstName = _a.firstName, lastName = _a.lastName, email = _a.email, phone = _a.phone;
                        updateData = { firstName: firstName, lastName: lastName, email: email, phone: phone };
                        if (req.file) {
                            updateData.profileImage = req.file.filename;
                        }
                        return [4 /*yield*/, users_1.default.findByIdAndUpdate(id, updateData, { new: true }).select('-password')];
                    case 1:
                        updated = _b.sent();
                        if (!updated)
                            return [2 /*return*/, res.status(404).json({ error: 'Korisnik nije pronađen.' })];
                        res.json(updated);
                        return [3 /*break*/, 3];
                    case 2:
                        err_5 = _b.sent();
                        res.status(500).json({ error: 'Greška na serveru.' });
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.updateUserStatus = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var id, status_1, updated, err_6;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        id = req.params.id;
                        status_1 = req.body.status;
                        if (!['active', 'pending', 'rejected'].includes(status_1)) {
                            return [2 /*return*/, res.status(400).json({ error: 'Nevazeci status.' })];
                        }
                        return [4 /*yield*/, users_1.default.findByIdAndUpdate(id, { status: status_1 }, { new: true }).select('-password')];
                    case 1:
                        updated = _a.sent();
                        if (!updated)
                            return [2 /*return*/, res.status(404).json({ error: 'Korisnik nije pronadjen.' })];
                        res.json(updated);
                        return [3 /*break*/, 3];
                    case 2:
                        err_6 = _a.sent();
                        res.status(500).json({ error: 'Greska na serveru.' });
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.adminUpdateUser = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var id, _a, firstName, lastName, email, phone, role, status_2, updated, err_7;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 2, , 3]);
                        id = req.params.id;
                        _a = req.body, firstName = _a.firstName, lastName = _a.lastName, email = _a.email, phone = _a.phone, role = _a.role, status_2 = _a.status;
                        return [4 /*yield*/, users_1.default.findByIdAndUpdate(id, { firstName: firstName, lastName: lastName, email: email, phone: phone, role: role, status: status_2 }, { new: true }).select('-password')];
                    case 1:
                        updated = _b.sent();
                        if (!updated)
                            return [2 /*return*/, res.status(404).json({ error: 'Korisnik nije pronadjen.' })];
                        res.json(updated);
                        return [3 /*break*/, 3];
                    case 2:
                        err_7 = _b.sent();
                        res.status(500).json({ error: 'Greska na serveru.' });
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.deleteUser = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var id, err_8;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        id = req.params.id;
                        return [4 /*yield*/, users_1.default.findByIdAndDelete(id)];
                    case 1:
                        _a.sent();
                        res.json({ message: 'Korisnik obrisan.' });
                        return [3 /*break*/, 3];
                    case 2:
                        err_8 = _a.sent();
                        res.status(500).json({ error: 'Greska na serveru.' });
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.getResetExpiry = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var token, user, err_9;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        token = req.params.token;
                        return [4 /*yield*/, users_1.default.findOne({ resetPasswordToken: token })];
                    case 1:
                        user = _a.sent();
                        if (!user) {
                            return [2 /*return*/, res.status(404).json({ error: 'Token nije pronađen.' })];
                        }
                        res.json({ resetPasswordExpires: user.resetPasswordExpires });
                        return [3 /*break*/, 3];
                    case 2:
                        err_9 = _a.sent();
                        res.status(500).json({ error: 'Greška na serveru.' });
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
    }
    return UserController;
}());
exports.UserController = UserController;

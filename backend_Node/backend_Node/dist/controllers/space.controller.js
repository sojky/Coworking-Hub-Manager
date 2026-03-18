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
exports.SpaceController = void 0;
var space_1 = __importDefault(require("../models/space"));
var SpaceController = /** @class */ (function () {
    function SpaceController() {
        var _this = this;
        this.getTop5 = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var topSpaces, err_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, space_1.default.find({
                                isActive: true,
                                isApproved: true
                            })
                                .sort({ likes: -1 })
                                .limit(5)];
                    case 1:
                        topSpaces = _a.sent();
                        res.json(topSpaces);
                        return [3 /*break*/, 3];
                    case 2:
                        err_1 = _a.sent();
                        console.error('Error fetching top spaces:', err_1);
                        res.status(500).json({ error: 'Greška pri učitavanju top 5 prostora.' });
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.getAllSpaces = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                try {
                    space_1.default.find({}).then(function (spaces) {
                        res.json(spaces);
                    });
                }
                catch (err) {
                    console.error('Error fetching top spaces:', err);
                    res.status(500).json({ error: 'Greška pri učitavanju top 5 prostora.' });
                }
                return [2 /*return*/];
            });
        }); };
        this.getSpace = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var id, space, err_2;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        id = req.params.id;
                        return [4 /*yield*/, space_1.default.findById(id)];
                    case 1:
                        space = _a.sent();
                        if (!space) {
                            return [2 /*return*/, res.status(404).json({ error: 'Prostor nije pronađen.' })];
                        }
                        res.json(space);
                        return [3 /*break*/, 3];
                    case 2:
                        err_2 = _a.sent();
                        console.error('Error fetching space:', err_2);
                        res.status(500).json({ error: 'Greška pri učitavanju prostora.' });
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.createSpace = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var _a, name_1, city, address, description, pricePerHour, penaltyLimit, openSpace, offices, conferenceRooms, managerId, officeNames, uniqueOfficeNames, roomNames, uniqueRoomNames, _i, conferenceRooms_1, room, User, manager, newSpace, err_3;
            var _b, _c, _d;
            return __generator(this, function (_e) {
                switch (_e.label) {
                    case 0:
                        _e.trys.push([0, 4, , 5]);
                        _a = req.body, name_1 = _a.name, city = _a.city, address = _a.address, description = _a.description, pricePerHour = _a.pricePerHour, penaltyLimit = _a.penaltyLimit, openSpace = _a.openSpace, offices = _a.offices, conferenceRooms = _a.conferenceRooms;
                        managerId = (_b = req.user) === null || _b === void 0 ? void 0 : _b.id;
                        if (!managerId)
                            return [2 /*return*/, res.status(401).json({ error: 'Nije autorizovan.' })];
                        // Validacija obaveznih polja
                        if (!name_1 || !city || !address || !description || !pricePerHour || !penaltyLimit) {
                            return [2 /*return*/, res.status(400).json({ error: 'Sva osnovna polja su obavezna.' })];
                        }
                        // openSpace mora postojati
                        if (!openSpace || typeof openSpace.numberOfDesks !== 'number' || openSpace.numberOfDesks < 1) {
                            return [2 /*return*/, res.status(400).json({ error: 'Otvoreni radni prostor sa brojem stolova je obavezan.' })];
                        }
                        // Provera jedinstvenih naziva kancelarija
                        if (offices && offices.length > 0) {
                            officeNames = offices.map(function (o) { return o.name; });
                            uniqueOfficeNames = new Set(officeNames);
                            if (uniqueOfficeNames.size !== officeNames.length) {
                                return [2 /*return*/, res.status(400).json({ error: 'Nazivi kancelarija moraju biti jedinstveni.' })];
                            }
                        }
                        // Provera jedinstvenih naziva konferencijskih sala + max 300 karaktera za equipment
                        if (conferenceRooms && conferenceRooms.length > 0) {
                            roomNames = conferenceRooms.map(function (r) { return r.name; });
                            uniqueRoomNames = new Set(roomNames);
                            if (uniqueRoomNames.size !== roomNames.length) {
                                return [2 /*return*/, res.status(400).json({ error: 'Nazivi konferencijskih sala moraju biti jedinstveni.' })];
                            }
                            for (_i = 0, conferenceRooms_1 = conferenceRooms; _i < conferenceRooms_1.length; _i++) {
                                room = conferenceRooms_1[_i];
                                if (room.equipment && room.equipment.length > 300) {
                                    return [2 /*return*/, res.status(400).json({ error: "Opis opreme za salu \"".concat(room.name, "\" ne sme biti du\u017Ei od 300 karaktera.") })];
                                }
                            }
                        }
                        return [4 /*yield*/, Promise.resolve().then(function () { return __importStar(require('../models/users')); })];
                    case 1:
                        User = (_e.sent()).default;
                        return [4 /*yield*/, User.findById(managerId)];
                    case 2:
                        manager = _e.sent();
                        if (!manager || manager.role !== 'manager') {
                            return [2 /*return*/, res.status(403).json({ error: 'Samo menadžer može kreirati prostor.' })];
                        }
                        newSpace = new space_1.default({
                            name: name_1,
                            city: city,
                            address: address,
                            description: description,
                            companyName: (_d = (_c = manager.company) === null || _c === void 0 ? void 0 : _c.name) !== null && _d !== void 0 ? _d : '',
                            managerId: managerId,
                            pricePerHour: Number(pricePerHour),
                            penaltyLimit: Number(penaltyLimit),
                            openSpace: { numberOfDesks: Number(openSpace.numberOfDesks) },
                            offices: offices !== null && offices !== void 0 ? offices : [],
                            conferenceRooms: conferenceRooms !== null && conferenceRooms !== void 0 ? conferenceRooms : [],
                            isActive: true,
                            isApproved: false,
                            likes: 0,
                            dislikes: 0,
                            images: []
                        });
                        return [4 /*yield*/, newSpace.save()];
                    case 3:
                        _e.sent();
                        res.status(201).json(newSpace);
                        return [3 /*break*/, 5];
                    case 4:
                        err_3 = _e.sent();
                        console.error('createSpace error:', err_3);
                        res.status(500).json({ error: 'Greška na serveru.' });
                        return [3 /*break*/, 5];
                    case 5: return [2 /*return*/];
                }
            });
        }); };
        this.updateSpace = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var id, managerId, space, _a, name_2, city, address, description, pricePerHour, penaltyLimit, offices, conferenceRooms, names, names, _i, conferenceRooms_2, room, updated, err_4;
            var _b, _c;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        _d.trys.push([0, 3, , 4]);
                        id = req.params.id;
                        managerId = (_b = req.user) === null || _b === void 0 ? void 0 : _b.id;
                        return [4 /*yield*/, space_1.default.findById(id)];
                    case 1:
                        space = _d.sent();
                        if (!space)
                            return [2 /*return*/, res.status(404).json({ error: 'Prostor nije pronađen.' })];
                        if (space.managerId.toString() !== managerId) {
                            return [2 /*return*/, res.status(403).json({ error: 'Nije vaš prostor.' })];
                        }
                        _a = req.body, name_2 = _a.name, city = _a.city, address = _a.address, description = _a.description, pricePerHour = _a.pricePerHour, penaltyLimit = _a.penaltyLimit, offices = _a.offices, conferenceRooms = _a.conferenceRooms;
                        if (offices && offices.length > 0) {
                            names = offices.map(function (o) { return o.name; });
                            if (new Set(names).size !== names.length)
                                return [2 /*return*/, res.status(400).json({ error: 'Nazivi kancelarija moraju biti jedinstveni.' })];
                        }
                        if (conferenceRooms && conferenceRooms.length > 0) {
                            names = conferenceRooms.map(function (r) { return r.name; });
                            if (new Set(names).size !== names.length)
                                return [2 /*return*/, res.status(400).json({ error: 'Nazivi sala moraju biti jedinstveni.' })];
                            for (_i = 0, conferenceRooms_2 = conferenceRooms; _i < conferenceRooms_2.length; _i++) {
                                room = conferenceRooms_2[_i];
                                if (((_c = room.equipment) === null || _c === void 0 ? void 0 : _c.length) > 300)
                                    return [2 /*return*/, res.status(400).json({ error: "Opis opreme za salu \"".concat(room.name, "\" ne sme biti du\u017Ei od 300 karaktera.") })];
                            }
                        }
                        return [4 /*yield*/, space_1.default.findByIdAndUpdate(id, {
                                name: name_2,
                                city: city,
                                address: address,
                                description: description,
                                pricePerHour: Number(pricePerHour),
                                penaltyLimit: Number(penaltyLimit),
                                offices: offices !== null && offices !== void 0 ? offices : space.offices,
                                conferenceRooms: conferenceRooms !== null && conferenceRooms !== void 0 ? conferenceRooms : space.conferenceRooms
                            }, { new: true })];
                    case 2:
                        updated = _d.sent();
                        res.json(updated);
                        return [3 /*break*/, 4];
                    case 3:
                        err_4 = _d.sent();
                        res.status(500).json({ error: 'Greška na serveru.' });
                        return [3 /*break*/, 4];
                    case 4: return [2 /*return*/];
                }
            });
        }); };
        this.getManagerSpaces = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var managerId, spaces, err_5;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 2, , 3]);
                        managerId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id;
                        return [4 /*yield*/, space_1.default.find({ managerId: managerId })];
                    case 1:
                        spaces = _b.sent();
                        res.json(spaces);
                        return [3 /*break*/, 3];
                    case 2:
                        err_5 = _b.sent();
                        res.status(500).json({ error: 'Greška na serveru.' });
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.approveSpace = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var id, updated, err_6;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        id = req.params.id;
                        return [4 /*yield*/, space_1.default.findByIdAndUpdate(id, { isApproved: true }, { new: true })];
                    case 1:
                        updated = _a.sent();
                        if (!updated)
                            return [2 /*return*/, res.status(404).json({ error: 'Prostor nije pronadjen.' })];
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
        this.deleteSpace = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var id, err_7;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        id = req.params.id;
                        return [4 /*yield*/, space_1.default.findByIdAndDelete(id)];
                    case 1:
                        _a.sent();
                        res.json({ message: 'Prostor obrisan.' });
                        return [3 /*break*/, 3];
                    case 2:
                        err_7 = _a.sent();
                        res.status(500).json({ error: 'Greska na serveru.' });
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
    }
    return SpaceController;
}());
exports.SpaceController = SpaceController;

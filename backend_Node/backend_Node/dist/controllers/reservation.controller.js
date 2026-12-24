"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReservationController = void 0;
var reservation_1 = __importDefault(require("../models/reservation"));
var ReservationController = /** @class */ (function () {
    function ReservationController() {
        var _this = this;
        this.createReservation = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var _a, _id, data, reservationData, newReservation, err_1;
            var _b, _c;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        _d.trys.push([0, 2, , 3]);
                        _a = req.body, _id = _a._id, data = __rest(_a, ["_id"]);
                        reservationData = __assign(__assign({}, data), { memberId: ((_b = req.user) === null || _b === void 0 ? void 0 : _b.id) || ((_c = req.user) === null || _c === void 0 ? void 0 : _c.userId) || data.memberId, status: data.status || 'pending', createdAt: data.createdAt || new Date() });
                        newReservation = new reservation_1.default(reservationData);
                        return [4 /*yield*/, newReservation.save()];
                    case 1:
                        _d.sent();
                        res.status(201).json(newReservation);
                        return [3 /*break*/, 3];
                    case 2:
                        err_1 = _d.sent();
                        console.error('Greška pri čuvanju rezervacije:', err_1);
                        res.status(400).json({
                            error: 'Neuspešna rezervacija',
                            details: err_1.message || err_1
                        });
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.getMemberReservations = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                try {
                    reservation_1.default.find({ memberId: req.params.memberId }).then(function (reservations) {
                        res.json(reservations);
                    });
                }
                catch (err) {
                    res.status(500).json({ error: 'Greška pri dohvatanju rezervacija' });
                }
                return [2 /*return*/];
            });
        }); };
        this.updateReservation = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                try {
                    reservation_1.default.findOneAndUpdate({ _id: req.body._id }, { status: req.body.status }, { new: true }).then(function (updated) {
                        res.json(updated);
                    });
                }
                catch (err) {
                    res.status(500).json({ error: 'Greška pri ažuriranju statusa' });
                }
                return [2 /*return*/];
            });
        }); };
        this.getSpaceReservations = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var reservations, err_2;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, reservation_1.default.find({ spaceId: req.params.spaceId })];
                    case 1:
                        reservations = _a.sent();
                        res.json(reservations);
                        return [3 /*break*/, 3];
                    case 2:
                        err_2 = _a.sent();
                        res.status(500).json({ error: 'Greška pri dohvatanju rezervacija prostora.' });
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.confirmOrNoShow = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var _a, reservationId, action, Reservation_1, reservation, now, start, diffMin, Penalty, Space, penaltyCount, space, isBanned, err_3;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 10, , 11]);
                        _a = req.body, reservationId = _a.reservationId, action = _a.action;
                        if (!['confirmed', 'no_show'].includes(action)) {
                            return [2 /*return*/, res.status(400).json({ error: 'Nevažeća akcija.' })];
                        }
                        return [4 /*yield*/, Promise.resolve().then(function () { return __importStar(require('../models/reservation')); })];
                    case 1:
                        Reservation_1 = (_b.sent()).default;
                        return [4 /*yield*/, Reservation_1.findById(reservationId)];
                    case 2:
                        reservation = _b.sent();
                        if (!reservation)
                            return [2 /*return*/, res.status(404).json({ error: 'Rezervacija nije pronađena.' })];
                        now = new Date();
                        start = new Date(reservation.from);
                        diffMin = (now.getTime() - start.getTime()) / 60000;
                        if (diffMin < 10) {
                            return [2 /*return*/, res.status(400).json({ error: 'Termin mora biti počeo pre najmanje 10 minuta.' })];
                        }
                        reservation.status = action;
                        return [4 /*yield*/, reservation.save()];
                    case 3:
                        _b.sent();
                        if (!(action === 'no_show')) return [3 /*break*/, 9];
                        return [4 /*yield*/, Promise.resolve().then(function () { return __importStar(require('../models/penalty')); })];
                    case 4:
                        Penalty = (_b.sent()).default;
                        return [4 /*yield*/, Promise.resolve().then(function () { return __importStar(require('../models/space')); })];
                    case 5:
                        Space = (_b.sent()).default;
                        return [4 /*yield*/, Penalty.create({
                                memberId: reservation.memberId,
                                spaceId: reservation.spaceId,
                                reservationId: reservation._id
                            })];
                    case 6:
                        _b.sent();
                        return [4 /*yield*/, Penalty.countDocuments({
                                memberId: reservation.memberId,
                                spaceId: reservation.spaceId
                            })];
                    case 7:
                        penaltyCount = _b.sent();
                        return [4 /*yield*/, Space.findById(reservation.spaceId)];
                    case 8:
                        space = _b.sent();
                        if (!space)
                            return [2 /*return*/, res.json({ reservation: reservation, banned: false })];
                        isBanned = penaltyCount >= space.penaltyLimit;
                        return [2 /*return*/, res.json({
                                reservation: reservation,
                                banned: isBanned,
                                penaltyCount: penaltyCount,
                                penaltyLimit: space.penaltyLimit,
                                message: isBanned
                                    ? "\u010Clan je dostigao ".concat(penaltyCount, "/").concat(space.penaltyLimit, " penala i vi\u0161e ne mo\u017Ee koristiti prostor \"").concat(space.name, "\".")
                                    : "Penal dodat. Trenutno: ".concat(penaltyCount, "/").concat(space.penaltyLimit, ".")
                            })];
                    case 9:
                        res.json({ reservation: reservation, banned: false });
                        return [3 /*break*/, 11];
                    case 10:
                        err_3 = _b.sent();
                        console.error('confirmOrNoShow error:', err_3);
                        res.status(500).json({ error: 'Greška na serveru.' });
                        return [3 /*break*/, 11];
                    case 11: return [2 /*return*/];
                }
            });
        }); };
        this.isMemberBanned = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var _a, memberId, spaceId, Penalty, Space, space, penaltyCount, isBanned, err_4;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 5, , 6]);
                        _a = req.params, memberId = _a.memberId, spaceId = _a.spaceId;
                        return [4 /*yield*/, Promise.resolve().then(function () { return __importStar(require('../models/penalty')); })];
                    case 1:
                        Penalty = (_b.sent()).default;
                        return [4 /*yield*/, Promise.resolve().then(function () { return __importStar(require('../models/space')); })];
                    case 2:
                        Space = (_b.sent()).default;
                        return [4 /*yield*/, Space.findById(spaceId)];
                    case 3:
                        space = _b.sent();
                        if (!space)
                            return [2 /*return*/, res.status(404).json({ error: 'Prostor nije pronađen.' })];
                        return [4 /*yield*/, Penalty.countDocuments({ memberId: memberId, spaceId: spaceId })];
                    case 4:
                        penaltyCount = _b.sent();
                        isBanned = penaltyCount >= space.penaltyLimit;
                        res.json({ isBanned: isBanned, penaltyCount: penaltyCount, penaltyLimit: space.penaltyLimit });
                        return [3 /*break*/, 6];
                    case 5:
                        err_4 = _b.sent();
                        res.status(500).json({ error: 'Greška na serveru.' });
                        return [3 /*break*/, 6];
                    case 6: return [2 /*return*/];
                }
            });
        }); };
        this.getManagerReservations = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var managerId, Space, spaces, spaceIds, Reservation_2, reservations, err_5;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 5, , 6]);
                        managerId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id;
                        if (!managerId)
                            return [2 /*return*/, res.status(401).json({ error: 'Nije autorizovan.' })];
                        return [4 /*yield*/, Promise.resolve().then(function () { return __importStar(require('../models/space')); })];
                    case 1:
                        Space = (_b.sent()).default;
                        return [4 /*yield*/, Space.find({ managerId: managerId })];
                    case 2:
                        spaces = _b.sent();
                        spaceIds = spaces.map(function (s) { return s._id; });
                        return [4 /*yield*/, Promise.resolve().then(function () { return __importStar(require('../models/reservation')); })];
                    case 3:
                        Reservation_2 = (_b.sent()).default;
                        return [4 /*yield*/, Reservation_2.find({ spaceId: { $in: spaceIds } })
                                .sort({ from: 1 })];
                    case 4:
                        reservations = _b.sent();
                        res.json(reservations);
                        return [3 /*break*/, 6];
                    case 5:
                        err_5 = _b.sent();
                        res.status(500).json({ error: 'Greška na serveru.' });
                        return [3 /*break*/, 6];
                    case 6: return [2 /*return*/];
                }
            });
        }); };
        this.moveReservation = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var _a, reservationId, from, to, managerId, Reservation_3, Space, reservation, space, newFrom, newTo, conflict, updated, err_6;
            var _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        _c.trys.push([0, 7, , 8]);
                        _a = req.body, reservationId = _a.reservationId, from = _a.from, to = _a.to;
                        managerId = (_b = req.user) === null || _b === void 0 ? void 0 : _b.id;
                        return [4 /*yield*/, Promise.resolve().then(function () { return __importStar(require('../models/reservation')); })];
                    case 1:
                        Reservation_3 = (_c.sent()).default;
                        return [4 /*yield*/, Promise.resolve().then(function () { return __importStar(require('../models/space')); })];
                    case 2:
                        Space = (_c.sent()).default;
                        return [4 /*yield*/, Reservation_3.findById(reservationId)];
                    case 3:
                        reservation = _c.sent();
                        if (!reservation)
                            return [2 /*return*/, res.status(404).json({ error: 'Rezervacija nije pronađena.' })];
                        return [4 /*yield*/, Space.findOne({ _id: reservation.spaceId, managerId: managerId })];
                    case 4:
                        space = _c.sent();
                        if (!space)
                            return [2 /*return*/, res.status(403).json({ error: 'Nemate pravo da menjate ovu rezervaciju.' })];
                        if (reservation.status === 'cancelled') {
                            return [2 /*return*/, res.status(400).json({ error: 'Otkazana rezervacija ne može biti pomerena.' })];
                        }
                        newFrom = new Date(from);
                        newTo = new Date(to);
                        return [4 /*yield*/, Reservation_3.findOne({
                                _id: { $ne: reservationId },
                                spaceId: reservation.spaceId,
                                elementName: reservation.elementName,
                                elementType: reservation.elementType,
                                status: { $ne: 'cancelled' },
                                from: { $lt: newTo },
                                to: { $gt: newFrom }
                            })];
                    case 5:
                        conflict = _c.sent();
                        if (conflict) {
                            return [2 /*return*/, res.status(400).json({ error: 'Odabrani termin se preklapa sa postojećom rezervacijom.' })];
                        }
                        return [4 /*yield*/, Reservation_3.findByIdAndUpdate(reservationId, { from: newFrom, to: newTo }, { new: true })];
                    case 6:
                        updated = _c.sent();
                        res.json(updated);
                        return [3 /*break*/, 8];
                    case 7:
                        err_6 = _c.sent();
                        console.error('moveReservation error:', err_6);
                        res.status(500).json({ error: 'Greška na serveru.' });
                        return [3 /*break*/, 8];
                    case 8: return [2 /*return*/];
                }
            });
        }); };
    }
    return ReservationController;
}());
exports.ReservationController = ReservationController;

"use strict";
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
exports.ReviewController = void 0;
var review_1 = __importDefault(require("../models/review"));
var reservation_1 = __importDefault(require("../models/reservation"));
var space_1 = __importDefault(require("../models/space"));
var ReviewController = /** @class */ (function () {
    function ReviewController() {
        var _this = this;
        // Dohvati poslednjih 10 recenzija za prostor
        this.getSpaceReviews = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var reviews, err_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, review_1.default.find({ spaceId: req.params.spaceId })
                                .sort({ createdAt: -1 })
                                .limit(10)];
                    case 1:
                        reviews = _a.sent();
                        res.json(reviews);
                        return [3 /*break*/, 3];
                    case 2:
                        err_1 = _a.sent();
                        res.status(500).json({ error: 'Greška pri dohvatanju recenzija.' });
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        // Dodaj recenziju (lajk/dislajk + komentar)
        this.addReview = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var _a, memberId, memberUsername, spaceId, type, comment, confirmedReservations, existingReviews, review, inc, err_2;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 5, , 6]);
                        _a = req.body, memberId = _a.memberId, memberUsername = _a.memberUsername, spaceId = _a.spaceId, type = _a.type, comment = _a.comment;
                        return [4 /*yield*/, reservation_1.default.find({
                                memberId: memberId,
                                spaceId: spaceId,
                                status: 'confirmed'
                            })];
                    case 1:
                        confirmedReservations = _b.sent();
                        if (confirmedReservations.length === 0) {
                            return [2 /*return*/, res.status(403).json({
                                    error: 'Možete ostaviti recenziju samo za prostore u kojima ste imali potvrđenu rezervaciju.'
                                })];
                        }
                        return [4 /*yield*/, review_1.default.countDocuments({ memberId: memberId, spaceId: spaceId })];
                    case 2:
                        existingReviews = _b.sent();
                        if (existingReviews >= confirmedReservations.length) {
                            return [2 /*return*/, res.status(403).json({
                                    error: "Dostigli ste limit recenzija (".concat(confirmedReservations.length, ") za ovaj prostor.")
                                })];
                        }
                        review = new review_1.default({ memberId: memberId, memberUsername: memberUsername, spaceId: spaceId, type: type, comment: comment });
                        return [4 /*yield*/, review.save()];
                    case 3:
                        _b.sent();
                        inc = type === 'like' ? { likes: 1 } : { dislikes: 1 };
                        return [4 /*yield*/, space_1.default.findByIdAndUpdate(spaceId, { $inc: inc })];
                    case 4:
                        _b.sent();
                        res.status(201).json(review);
                        return [3 /*break*/, 6];
                    case 5:
                        err_2 = _b.sent();
                        res.status(500).json({ error: 'Greška pri dodavanju recenzije.' });
                        return [3 /*break*/, 6];
                    case 6: return [2 /*return*/];
                }
            });
        }); };
        // Koliko recenzija clan moze jos da ostavi za ovaj prostor
        this.getMemberReviewStatus = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var _a, memberId, spaceId, confirmedCount, reviewCount, err_3;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 3, , 4]);
                        _a = req.params, memberId = _a.memberId, spaceId = _a.spaceId;
                        return [4 /*yield*/, reservation_1.default.countDocuments({
                                memberId: memberId,
                                spaceId: spaceId,
                                status: 'confirmed'
                            })];
                    case 1:
                        confirmedCount = _b.sent();
                        return [4 /*yield*/, review_1.default.countDocuments({ memberId: memberId, spaceId: spaceId })];
                    case 2:
                        reviewCount = _b.sent();
                        res.json({
                            confirmedCount: confirmedCount,
                            reviewCount: reviewCount,
                            canReview: reviewCount < confirmedCount
                        });
                        return [3 /*break*/, 4];
                    case 3:
                        err_3 = _b.sent();
                        res.status(500).json({ error: 'Greška.' });
                        return [3 /*break*/, 4];
                    case 4: return [2 /*return*/];
                }
            });
        }); };
    }
    return ReviewController;
}());
exports.ReviewController = ReviewController;

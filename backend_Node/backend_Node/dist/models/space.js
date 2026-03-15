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
Object.defineProperty(exports, "__esModule", { value: true });
var mongoose_1 = __importStar(require("mongoose"));
var OfficeSchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    numberOfDesks: { type: Number, required: true }
}, { _id: false });
var ConferenceRoomSchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    equipment: { type: String, required: true }
}, { _id: false });
var SpaceSchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    city: { type: String, required: true },
    address: { type: String, required: true },
    description: { type: String, required: true },
    companyName: { type: String, required: true },
    managerId: { type: mongoose_1.Schema.Types.ObjectId, ref: 'User', required: true },
    pricePerHour: { type: Number, required: true },
    penaltyLimit: { type: Number, required: true },
    isActive: { type: Boolean, default: true },
    isApproved: { type: Boolean, default: false },
    likes: { type: Number, default: 0 },
    dislikes: { type: Number, default: 0 },
    images: [{ type: String }],
    openSpace: {
        numberOfDesks: { type: Number, required: true }
    },
    offices: [OfficeSchema],
    conferenceRooms: [ConferenceRoomSchema],
    createdAt: { type: Date, default: Date.now }
});
exports.default = mongoose_1.default.model('Space', SpaceSchema, 'prostori');

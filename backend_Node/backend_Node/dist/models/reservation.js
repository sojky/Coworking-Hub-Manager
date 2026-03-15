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
var ReservationSchema = new mongoose_1.Schema({
    memberId: { type: mongoose_1.Schema.Types.ObjectId, ref: 'User', required: true }, // Referenca na korisnika
    spaceId: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Space', required: true }, // Referenca na prostor
    elementType: {
        type: String,
        enum: ['openSpace', 'office', 'conferenceRoom'],
        required: true
    }, // Tip elementa koji se rezerviše
    elementName: { type: String, required: true }, // Naziv (npr. "Kancelarija A1")
    from: { type: Date, required: true }, // Početak rezervacije
    to: { type: Date, required: true }, // Kraj rezervacije
    status: {
        type: String,
        enum: ['pending', 'confirmed', 'no_show', 'cancelled'],
        default: 'pending'
    }, // Status rezervacije
    createdAt: { type: Date, default: Date.now } // Vreme kreiranja zahteva
});
exports.default = mongoose_1.default.model('Reservation', ReservationSchema, 'rezervacije');

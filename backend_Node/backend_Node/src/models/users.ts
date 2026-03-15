import mongoose from "mongoose";
import bcrypt from 'bcrypt';

const SALT_ROUNDS = 10;

const companySchema = new mongoose.Schema({
  name:         { type: String, required: true },
  address:      { type: String, required: true },
  maticniBroj:  { type: String, required: true, match: /^\d{8}$/ },
  pib:          { type: String, required: true, match: /^[1-9]\d{8}$/ },
});

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, trim: true, alias: 'kor_ime' },
  password: { type: String, required: true },
  firstName: { type: String, required: true, alias: 'ime' },
  lastName:  { type: String, required: true, alias: 'prezime' },
  phone:     { type: String, required: true, alias: 'kontakt' },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, alias: 'mejl' },
  profileImage: { type: String, default: "default.png" },
  role: { type: String, enum: ["admin", "member", "manager"], required: true },
  status: { type: String, enum: ["pending", "active", "rejected"], default: "pending" },
  company: {
    type: companySchema,
    required: function (this: any) { return this.role === "manager"; },
    default: undefined,
  },
  resetPasswordToken: { type: String },
  resetPasswordExpires: { type: Date },
}, {
  timestamps: { createdAt: "createdAt", updatedAt: false }
});


userSchema.methods.comparePassword = async function (candidatePassword: string) {
  return bcrypt.compare(candidatePassword, this.password);
};

export default mongoose.model("User", userSchema, "korisnici");
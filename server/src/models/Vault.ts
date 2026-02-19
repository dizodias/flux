import mongoose, { Document, Schema } from 'mongoose';

export interface IVault extends Document {
  user: mongoose.Schema.Types.ObjectId;
  name: string;
  targetAmount: number;
  currentAmount: number;
  color: string; // To customize the horizontal bar color
  deadline?: Date;
}

const VaultSchema: Schema = new Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true, trim: true },
    targetAmount: { type: Number, required: true, min: 0 },
    currentAmount: { type: Number, default: 0, min: 0 },
    color: { type: String, default: '#7c3aed' }, // Default to aurora-purple
    deadline: { type: Date }
  },
  { timestamps: true }
);

const Vault = mongoose.model<IVault>('Vault', VaultSchema);
export default Vault;
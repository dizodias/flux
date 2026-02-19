import mongoose, { Document, Schema } from 'mongoose';

export interface ITransaction extends Document {
  user: mongoose.Schema.Types.ObjectId;
  title: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  date: Date;
  // New Recurrence fields
  isRecurring: boolean;
  recurrenceInterval?: 'daily' | 'weekly' | 'biweekly' | 'monthly' | 'yearly';
  costType?: 'fixed' | 'variable'; // Only makes sense for expenses, but good to have
}

const TransactionSchema: Schema = new Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true },
    amount: { type: Number, required: true },
    type: { type: String, enum: ['income', 'expense'], required: true },
    category: { type: String, required: true },
    date: { type: Date, default: Date.now },
    
    // Recurrence & Forecasting
    isRecurring: { type: Boolean, default: false },
    recurrenceInterval: { 
      type: String, 
      enum: ['daily', 'weekly', 'biweekly', 'monthly', 'yearly'],
      required: function(this: ITransaction) { return this.isRecurring; } // Required if isRecurring is true
    },
    costType: {
      type: String,
      enum: ['fixed', 'variable']
    }
  },
  { timestamps: true }
);

const Transaction = mongoose.model<ITransaction>('Transaction', TransactionSchema);
export default Transaction;
import mongoose, { Document, Schema } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IUser extends Document {
  name: string;
  email: string;
  passwordHash: string;
  // --- Separated Categories ---
  incomeCategories: string[];
  expenseCategories: string[];
  preferences: {
    showExpenseChart: boolean;
    showIncomeChart: boolean;
    showChartPercentages: boolean;
    currency: { type: String, default: 'USD' },
    language: { type: String, default: 'en' },
    theme: { type: String, default: 'dark' }
  };
  matchPassword(enteredPassword: string): Promise<boolean>;
}

const UserSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    passwordHash: { type: String, required: true },
    
    // Default categories separated by type
    incomeCategories: {
      type: [String],
      default: ['Salário', 'Investimentos', 'Freelance', 'Outros'],
    },
    expenseCategories: {
      type: [String],
      default: ['Alimentação', 'Moradia', 'Transporte', 'Saúde', 'Educação', 'Lazer'],
    },
    
    preferences: {
      showExpenseChart: { type: Boolean, default: true },
      showIncomeChart: { type: Boolean, default: false },
      showChartPercentages: { type: Boolean, default: true },
      currency: { type: String, default: 'USD' },
      language: { type: String, default: 'en' },
      theme: { type: String, default: 'dark' }
    }
  },
  { timestamps: true }
);

UserSchema.pre('save', async function () {
  if (!this.isModified('passwordHash')) return;
  const salt = await bcrypt.genSalt(10);
  this.passwordHash = await bcrypt.hash(this.passwordHash as string, salt);
});

UserSchema.methods.matchPassword = async function (enteredPassword: string): Promise<boolean> {
  return await bcrypt.compare(enteredPassword, this.passwordHash);
};

const User = mongoose.model<IUser>('User', UserSchema);
export default User;
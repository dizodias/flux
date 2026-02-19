import { Request, Response } from 'express';
import { z } from 'zod';
import User from '../models/User';
import generateToken from '../utils/generateToken';
import { sendSuccess, sendError } from '../utils/responseHandler';

// --- Validation Schemas ---
const registerSchema = z.object({
  name: z.string().min(3),
  email: z.string().email(),
  password: z.string().min(6),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

// Update profile schema now supports separated category arrays
const updateProfileSchema = z.object({
  name: z.string().min(3).optional(),
  password: z.string().min(6).optional(),
  incomeCategories: z.array(z.string()).optional(),
  expenseCategories: z.array(z.string()).optional(),
  preferences: z.object({
    showExpenseChart: z.boolean().optional(),
    showIncomeChart: z.boolean().optional(),
    showChartPercentages: z.boolean().optional(),
    currency: z.enum(['BRL', 'USD', 'EUR', 'GBP']).optional(),
    language: z.enum(['pt', 'en']).optional(),
    theme: z.enum(['light', 'dark']).optional()
  }).optional()
});

export class AuthController {
  
  async register(req: Request, res: Response) {
    try {
      const { name, email, password } = registerSchema.parse(req.body);
      const userExists = await User.findOne({ email });
      if (userExists) return sendError(res, 'Este email já está cadastrado.');

      const user = await User.create({ name, email, passwordHash: password });
      return sendSuccess(res, {
        _id: user._id, name: user.name, email: user.email, token: generateToken(user._id.toString()),
        preferences: user.preferences
      }, 201);
    } catch (error: any) {
      if (error instanceof z.ZodError) return sendError(res, (error as any).errors[0].message);
      return sendError(res, 'Erro ao registrar usuário', 500);
    }
  }

  async login(req: Request, res: Response) {
    try {
      const { email, password } = loginSchema.parse(req.body);
      const user = await User.findOne({ email });

      if (user && (await user.matchPassword(password))) {
        return sendSuccess(res, {
          _id: user._id, name: user.name, email: user.email, token: generateToken(user._id.toString()),
          preferences: user.preferences
        });
      } else {
        return sendError(res, 'Email ou senha inválidos', 401);
      }
    } catch (error: any) {
      if (error instanceof z.ZodError) return sendError(res, (error as any).errors[0].message);
      return sendError(res, 'Erro ao realizar login', 500);
    }
  }

  async getProfile(req: any, res: Response) {
    try {
      const user = await User.findById(req.user._id).select('-passwordHash');
      if (!user) return sendError(res, 'Usuário não encontrado', 404);
      return sendSuccess(res, user);
    } catch (error) {
      return sendError(res, 'Erro ao buscar perfil', 500);
    }
  }

  async updateProfile(req: any, res: Response) {
    try {
      const data = updateProfileSchema.parse(req.body);
      const user = await User.findById(req.user._id);
      
      if (!user) return sendError(res, 'Usuário não encontrado', 404);

      if (data.name) user.name = data.name;
      if (data.password) user.passwordHash = data.password;
      if (data.incomeCategories) user.incomeCategories = data.incomeCategories;
      if (data.expenseCategories) user.expenseCategories = data.expenseCategories;
      if (data.preferences) user.preferences = { ...user.preferences, ...data.preferences as any };

      await user.save();

      return sendSuccess(res, {
        _id: user._id,
        name: user.name,
        email: user.email,
        incomeCategories: user.incomeCategories,
        expenseCategories: user.expenseCategories,
        preferences: user.preferences
      });

    } catch (error: any) {
      if (error instanceof z.ZodError) return sendError(res, (error as any).errors[0].message);
      return sendError(res, 'Erro ao atualizar perfil', 500);
    }
  }
}
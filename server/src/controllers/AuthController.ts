import { Request, Response } from 'express';
import { z } from 'zod';
import User from '../models/User';
import generateToken from '../utils/generateToken';
import { sendSuccess, sendError } from '../utils/responseHandler';

// Schemas de Validação
const registerSchema = z.object({
  name: z.string().min(3, "Nome deve ter no mínimo 3 caracteres"),
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "Senha deve ter no mínimo 6 caracteres"),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export class AuthController {
  
  // --- REGISTRAR USUÁRIO ---
  async register(req: Request, res: Response) {
    try {
      const { name, email, password } = registerSchema.parse(req.body);

      const userExists = await User.findOne({ email });
      if (userExists) {
        return sendError(res, 'Este email já está cadastrado.');
      }

      const user = await User.create({
        name,
        email,
        passwordHash: password,
      });

      // Retorno de Sucesso
      return sendSuccess(res, {
        _id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id.toString()),
      }, 201);

    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return sendError(res, (error as any).errors[0].message);
      }
      return sendError(res, error.message || 'Erro ao registrar usuário', 500);
    }
  }

  // --- LOGIN ---
  async login(req: Request, res: Response) {
    try {
      const { email, password } = loginSchema.parse(req.body);

      const user = await User.findOne({ email });

      if (user && (await user.matchPassword(password))) {
        return sendSuccess(res, {
          _id: user._id,
          name: user.name,
          email: user.email,
          token: generateToken(user._id.toString()),
        });
      } else {
        return sendError(res, 'Email ou senha inválidos', 401);
      }

    } catch (error: any) {
      // Mesma solução aqui
      if (error instanceof z.ZodError) {
        return sendError(res, (error as any).errors[0].message);
      }
      return sendError(res, 'Erro ao realizar login', 500);
    }
  }
}
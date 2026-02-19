import { Request, Response } from 'express';
import { z } from 'zod';
import Vault from '../models/Vault';
import { sendSuccess, sendError } from '../utils/responseHandler';

// --- Validation Schemas ---
const vaultSchema = z.object({
  name: z.string().min(1, "O nome do cofre é obrigatório"),
  targetAmount: z.number().positive("A meta deve ser maior que zero"),
  color: z.string().default('#7c3aed'), // Standart color for vaults
  deadline: z.string().optional(),
});

const addMoneySchema = z.object({
  amount: z.number().positive("O valor deve ser positivo"),
});

interface AuthRequest extends Request {
  user?: any;
}

export class VaultController {
  
  // 1. Create new vault
  async create(req: AuthRequest, res: Response) {
    try {
      const data = vaultSchema.parse(req.body);
      const vault = await Vault.create({
        ...data,
        user: req.user._id,
        currentAmount: 0 // Starts with zero money in the vault
      });
      return sendSuccess(res, vault, 201);
    } catch (error: any) {
      if (error instanceof z.ZodError) return sendError(res, (error as any).errors[0].message);
      return sendError(res, 'Erro ao criar cofre', 500);
    }
  }

  // 2. List all vaults for user
  async getAll(req: AuthRequest, res: Response) {
    try {
      const vaults = await Vault.find({ user: req.user._id }).sort({ createdAt: -1 });
      return sendSuccess(res, vaults);
    } catch (error) {
      return sendError(res, 'Erro ao buscar cofres', 500);
    }
  }

  // 3. Add money to vault
  async addMoney(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const { amount } = addMoneySchema.parse(req.body);

      const vault = await Vault.findOne({ _id: id, user: req.user._id });
      if (!vault) return sendError(res, 'Cofre não encontrado', 404);

      vault.currentAmount += amount;
      await vault.save();
      return sendSuccess(res, vault);
    } catch (error: any) {
      if (error instanceof z.ZodError) return sendError(res, (error as any).errors[0].message);
      return sendError(res, 'Erro ao adicionar dinheiro', 500);
    }
  }

  // 4. Delet vault
  async delete(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const vault = await Vault.findOne({ _id: id, user: req.user._id });
      if (!vault) return sendError(res, 'Cofre não encontrado', 404);

      await vault.deleteOne();
      return sendSuccess(res, { message: 'Cofre removido com sucesso' });
    } catch (error) {
      return sendError(res, 'Erro ao deletar cofre', 500);
    }
  }
}
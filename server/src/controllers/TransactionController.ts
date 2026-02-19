import { Request, Response } from 'express';
import { z } from 'zod';
import Transaction from '../models/Transaction';
import { sendSuccess, sendError } from '../utils/responseHandler';

const transactionSchema = z.object({
  title: z.string().min(1, "O título é obrigatório"),
  amount: z.number().positive("O valor deve ser positivo"),
  type: z.enum(['income', 'expense']),
  category: z.string().min(1, "A categoria é obrigatória"),
  date: z.string().optional(),
  isRecurring: z.boolean().optional().default(false),
  recurrenceInterval: z.enum(['daily', 'weekly', 'biweekly', 'monthly', 'yearly']).optional(),
  costType: z.enum(['fixed', 'variable']).optional(),
});

const updateTransactionSchema = z.object({
  title: z.string().min(1).optional(),
  amount: z.number().positive().optional(),
  type: z.enum(['income', 'expense']).optional(),
  category: z.string().min(1).optional(),
  date: z.string().optional(),
  isRecurring: z.boolean().optional(),
  recurrenceInterval: z.enum(['daily', 'weekly', 'biweekly', 'monthly', 'yearly']).optional(),
  costType: z.enum(['fixed', 'variable']).optional(),
});

interface AuthRequest extends Request {
  user?: any;
}

export class TransactionController {
  
async create(req: AuthRequest, res: Response) {
    try {
      const data = transactionSchema.parse(req.body);
      const userId = req.user._id;

      // Smart Recurrence Engine (Timezone Proof)
      if (data.isRecurring && data.recurrenceInterval) {
        const transactionsToCreate = [];
        
        // Isola Ano, Mês e Dia EXATOS enviados pelo frontend
        let year = new Date().getFullYear();
        let month = new Date().getMonth(); 
        let day = new Date().getDate();
        
        if (data.date) {
          const parts = data.date.split('-');
          year = parseInt(parts[0]);
          month = parseInt(parts[1]) - 1; // JS Months são 0-indexed (0-11)
          day = parseInt(parts[2]);
        }

        let occurrences = 1;
        switch (data.recurrenceInterval) {
          case 'daily': occurrences = 30; break;
          case 'weekly': occurrences = 12; break;
          case 'biweekly': occurrences = 6; break;
          case 'monthly': occurrences = 12; break; // 12 Meses cravados
          case 'yearly': occurrences = 5; break;
        }

        for (let i = 0; i < occurrences; i++) {
          // Cria uma data limpa no fuso local
          const newDate = new Date(year, month, day);
          
          if (data.recurrenceInterval === 'daily') newDate.setDate(day + i);
          else if (data.recurrenceInterval === 'weekly') newDate.setDate(day + (i * 7));
          else if (data.recurrenceInterval === 'biweekly') newDate.setDate(day + (i * 14));
          else if (data.recurrenceInterval === 'monthly') newDate.setMonth(month + i); // Soma +1 mês perfeitamente
          else if (data.recurrenceInterval === 'yearly') newDate.setFullYear(year + i);
          
          transactionsToCreate.push({ ...data, date: newDate, user: userId });
        }

        const createdTransactions = await Transaction.insertMany(transactionsToCreate);
        return sendSuccess(res, createdTransactions[0], 201);
      } 
      
      const transaction = await Transaction.create({ ...data, user: userId });
      return sendSuccess(res, transaction, 201);
    } catch (error: any) {
      if (error instanceof z.ZodError) return sendError(res, (error as any).errors[0].message);
      return sendError(res, 'Erro ao criar transação', 500);
    }
  }

  async getAll(req: AuthRequest, res: Response) {
    try {
      const { month, year } = req.query;
      let query: any = { user: req.user._id };

      if (month && year) {
        const startDate = new Date(Number(year), Number(month) - 1, 1);
        const endDate = new Date(Number(year), Number(month), 0, 23, 59, 59, 999);
        query.date = { $gte: startDate, $lte: endDate };
      }

      const transactions = await Transaction.find(query).sort({ date: -1 });
      return sendSuccess(res, transactions);
    } catch (error) {
      return sendError(res, 'Erro ao buscar transações', 500);
    }
  }

  async update(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const data = updateTransactionSchema.parse(req.body);

      const transaction = await Transaction.findOneAndUpdate(
        { _id: id, user: req.user._id },
        data,
        { new: true }
      );

      if (!transaction) return sendError(res, 'Transação não encontrada ou permissão negada', 404);
      return sendSuccess(res, transaction);
    } catch (error: any) {
      if (error instanceof z.ZodError) return sendError(res, (error as any).errors[0].message);
      return sendError(res, 'Erro ao atualizar transação', 500);
    }
  }

  async delete(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const transaction = await Transaction.findOne({ _id: id, user: req.user._id });

      if (!transaction) return sendError(res, 'Transação não encontrada', 404);
      await transaction.deleteOne();

      return sendSuccess(res, { message: 'Transação removida com sucesso' });
    } catch (error) {
      return sendError(res, 'Erro ao deletar transação', 500);
    }
  }
}
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User';
import { sendError } from '../utils/responseHandler';

interface AuthRequest extends Request {
  user?: any;
}

export const protect = async (req: AuthRequest, res: Response, next: NextFunction) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];

      const decoded: any = jwt.verify(token, process.env.JWT_SECRET || 'segredo_padrao_dev_123');

      req.user = await User.findById(decoded.id).select('-passwordHash');

      next();
    } catch (error) {
      return sendError(res, 'Token inválido, faça login novamente.', 401);
    }
  }

  if (!token) {
    return sendError(res, 'Acesso negado, sem token.', 401);
  }
};
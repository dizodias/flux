import jwt from 'jsonwebtoken';

const generateToken = (id: string): string => {
  const secret = process.env.JWT_SECRET || 'segredo_padrao_dev_123';
  
  return jwt.sign({ id }, secret, {
    expiresIn: '30d', // O usuário fica logado por 30 dias
  });
};

export default generateToken;
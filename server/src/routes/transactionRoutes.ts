import { Router } from 'express';
import { TransactionController } from '../controllers/TransactionController';
import { protect } from '../middlewares/authMiddleware';

const router = Router();
const transactionController = new TransactionController();

router.use(protect);
router.post('/', (req, res) => transactionController.create(req as any, res));
router.put('/:id', (req, res) => transactionController.update(req as any, res));
router.get('/', (req, res) => transactionController.getAll(req as any, res));
router.delete('/:id', (req, res) => transactionController.delete(req as any, res));

export default router;
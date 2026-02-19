import { Router } from 'express';
import { VaultController } from '../controllers/VaultController';
import { protect } from '../middlewares/authMiddleware';

const router = Router();
const vaultController = new VaultController();

// All routes are protected | User must be authenticated
router.use(protect);
router.post('/', (req, res) => vaultController.create(req, res));
router.get('/', (req, res) => vaultController.getAll(req, res));
router.put('/:id/add', (req, res) => vaultController.addMoney(req, res));
router.delete('/:id', (req, res) => vaultController.delete(req, res));

export default router;
// routes/orderRoutes.js
import express from 'express';
import upload from '../middleware/uploadMiddleware.js';
import * as orderController from '../controllers/orderController.js';

const router = express.Router();

router.get('/', orderController.getOrders);
router.post('/submit', upload.single('prescription'), orderController.createOrder);
router.patch('/:id/status', orderController.updateOrderStatus);

export default router;
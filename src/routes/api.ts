import { Router } from "express";
import { register, login} from '../controllers/authController';
import { getAllServices } from '../controllers/serviceController';
import { createBooking, getMyBookings } from '../controllers/bookingController';
import { verifyToken } from '../middleware/authMiddleware';

const router = Router();

// Auth
router.post('/auth/register', register);
router.post('/auth/login', login);

// Public Routes
router.get('/services', getAllServices);

// Protected 
router.post('/booking', verifyToken, createBooking);
router.get('/my-orders', verifyToken, getMyBookings);

export default router;


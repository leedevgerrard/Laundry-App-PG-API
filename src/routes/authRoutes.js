import express from 'express';
import { register } from '../controllers/authController.js';

const router = express.Router();

// router.route('/login').post();
router.route('/register').post(register);

export default router;
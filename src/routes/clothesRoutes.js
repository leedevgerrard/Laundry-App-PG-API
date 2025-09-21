import express from 'express';

import { getAllClothes, getClothesById, addClothes, updateClothes, deleteClothes } from '../controllers/clothesController.js';
import { tokenVerification } from '../middlewares/tokenVerification.js';

const router = express.Router();

router.route('/').get(tokenVerification, getAllClothes).post(tokenVerification, addClothes);
router.route('/:id').get(tokenVerification, getClothesById).put(tokenVerification, updateClothes).delete(tokenVerification, deleteClothes);

export default router;
import express from 'express';

import { getAllClothes, getClothesById, addClothes, updateClothes, deleteClothes } from '../controllers/clothesController.js';

const router = express.Router();

router.route('/').get(getAllClothes).post(addClothes);
router.route('/:id').get(getClothesById).put(updateClothes).delete(deleteClothes);

export default router;
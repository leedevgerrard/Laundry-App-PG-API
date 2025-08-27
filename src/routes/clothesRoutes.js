import express from 'express';

const router = express.Router();

router.route('/').get(getAllClothes)

export default router;
import express from 'express';
import MenuItem from '../models/MenuItem.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const item = await MenuItem.create(req.body);
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:restaurantId', async (req, res) => {
  try {
    const items = await MenuItem.find({ restaurant: req.params.restaurantId });
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
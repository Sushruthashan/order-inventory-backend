import { Router } from 'express';

const router = Router();

// simple test route
router.get('/', (req, res) => {
  res.send('Product route working!');
});

export default router;

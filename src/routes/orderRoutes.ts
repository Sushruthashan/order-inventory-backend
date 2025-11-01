import { Router } from 'express';

const router = Router();

// simple test route
router.get('/', (req, res) => {
  res.send('Order route working!');
});

export default router;

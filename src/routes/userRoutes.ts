import { Router } from 'express';

const router = Router();

// simple test route
router.get('/', (req, res) => {
  res.send('User route working!');
});

export default router;

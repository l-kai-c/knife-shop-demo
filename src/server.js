import express from 'express';
import { authRouter } from './routes/auth.js';
import { productRouter } from './routes/products.js';
import { cartRouter } from './routes/cart.js';
import { orderRouter } from './routes/orders.js';

const app = express();
app.use(express.json());

app.use('/api/auth', authRouter);
app.use('/api/products', productRouter);
app.use('/api/cart', cartRouter);
app.use('/api/orders', orderRouter);

app.listen(4000, () => {
  console.log('Knife Shop running on http://localhost:4000');
});

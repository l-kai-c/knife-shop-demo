import { Router } from 'express';
import { products } from '../models/products.js';

export const cartRouter = Router();

// インメモリカート（本番はセッション or DB）
const carts = {};

// カートに追加
cartRouter.post('/add', (req, res) => {
  const { userId, productId, quantity } = req.body;
  if (!userId || !productId) {
    return res.status(400).json({ error: 'userId と productId は必須です' });
  }

  const product = products.find(p => p.id === productId);
  if (!product) {
    return res.status(404).json({ error: '商品が見つかりません' });
  }

  // BUG: 在庫チェックをしていない（要件では在庫数を超える追加は不可）
  if (!carts[userId]) carts[userId] = [];
  carts[userId].push({ productId, quantity: quantity || 1, price: product.price });

  res.json({ message: 'カートに追加しました', cart: carts[userId] });
});

// カート表示
cartRouter.get('/:userId', (req, res) => {
  const cart = carts[req.params.userId] || [];
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  // 要件: 税込み表示が必要だが税計算していない
  res.json({ items: cart, total });
});

// カートから削除 - 要件にあるが未実装
// TODO: カートからの商品削除機能

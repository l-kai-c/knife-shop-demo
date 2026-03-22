import { Router } from 'express';
import { products } from '../models/products.js';

export const productRouter = Router();

// 商品一覧
productRouter.get('/', (req, res) => {
  // 要件: カテゴリ別フィルタリング + ソート機能
  // 実装: フィルタリングのみ、ソートが未実装
  const { category } = req.query;
  let result = products;
  if (category) {
    result = products.filter(p => p.category === category);
  }
  res.json(result);
});

// 商品詳細
productRouter.get('/:id', (req, res) => {
  const product = products.find(p => p.id === Number(req.params.id));
  if (!product) {
    return res.status(404).json({ error: '商品が見つかりません' });
  }
  // 要件: 商品レビュー表示機能が必要だが未実装
  res.json(product);
});

// 商品検索
productRouter.get('/search', (req, res) => {
  const { q } = req.query;
  if (!q) return res.json([]);
  const result = products.filter(p =>
    p.name.includes(q)
  );
  res.json(result);
});

// DEAD CODE: 使われていない管理者用エンドポイント
productRouter.post('/admin/bulk-update', (req, res) => {
  res.json({ message: 'not implemented' });
});

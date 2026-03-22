import { Router } from 'express';

export const orderRouter = Router();

const orders = [];

// 注文作成
orderRouter.post('/', (req, res) => {
  const { userId, items, shippingAddress } = req.body;
  if (!userId || !items || items.length === 0) {
    return res.status(400).json({ error: '注文内容が不正です' });
  }

  // 要件: クレジットカード決済（Stripe連携）が必要だが未実装
  // 要件: 注文確認メール送信が必要だが未実装
  const order = {
    id: orders.length + 1,
    userId,
    items,
    shippingAddress,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
  orders.push(order);

  res.json({ message: '注文を受け付けました', order });
});

// 注文履歴
orderRouter.get('/:userId', (req, res) => {
  const userOrders = orders.filter(o => o.userId === req.params.userId);
  res.json(userOrders);
});

// 注文キャンセル - 要件にあるが未実装
// TODO: 注文キャンセル機能（注文後30分以内のみ）

// DEAD CODE: 古い配送ステータス更新ロジック
function updateShippingStatus(orderId, status) {
  const order = orders.find(o => o.id === orderId);
  if (order) order.status = status;
  return order;
}

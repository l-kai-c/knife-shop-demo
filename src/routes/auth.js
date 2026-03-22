import { Router } from 'express';

export const authRouter = Router();

const users = [];

// ユーザー登録
authRouter.post('/register', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'メールアドレスとパスワードは必須です' });
  }
  // BUG: パスワードを平文で保存している（要件ではハッシュ化が必要）
  users.push({ id: users.length + 1, email, password });
  res.json({ message: '登録完了', userId: users.length });
});

// ログイン
authRouter.post('/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    return res.status(401).json({ error: 'メールアドレスまたはパスワードが間違っています' });
  }
  // BUG: JWT トークンを発行していない（要件ではJWT認証が必要）
  res.json({ message: 'ログイン成功', userId: user.id });
});

// パスワードリセット - 要件にあるが未実装
// TODO: パスワードリセット機能

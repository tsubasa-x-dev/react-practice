import { useState } from 'react';

// 1. おみくじ1回分の結果の「型」を定義
type Fortune = {
  rank: string;
  message: string;
  color: string;
};

// 2. おみくじのデータ一覧
const FORTUNE_LIST: Fortune[] = [
  { rank: '大吉', message: '最高の1日！新しい挑戦がうまくいきます。', color: 'red' },
  { rank: '中吉', message: 'いいことがありそう。落ち着いて行動しよう。', color: 'orange' },
  { rank: '小吉', message: '小さな幸せが見つかる日。周りの人に感謝を。', color: 'green' },
  { rank: '凶', message: '今日は無理せずゆっくり休むのが吉です。', color: 'blue' },
];

export default function App() {
  // 引いた結果を保存する箱（最初はまだ引いていないので null）
  const [result, setResult] = useState<Fortune | null>(null);

  // おみくじを引く処理
  const handleDraw = () => {
    // 0 〜 3 のランダムな数字を作る
    const randomIndex = Math.floor(Math.random() * FORTUNE_LIST.length);
    // ランダムに選んだ1つを result にセットする
    setResult(FORTUNE_LIST[randomIndex]);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>TSX おみくじ</h1>

      <button onClick={handleDraw}>おみくじを引く</button>

      {/* result にデータが入っているかどうかで表示を切り替え */}
      {result ? (
        <div style={{ marginTop: '20px', border: '1px solid #ccc', padding: '16px', maxWidth: '300px' }}>
          <h2 style={{ color: result.color }}>結果：{result.rank}</h2>
          <p>{result.message}</p>
        </div>
      ) : (
        <p>ボタンを押して今日の運勢を占おう！</p>
      )}
    </div>
  );
}

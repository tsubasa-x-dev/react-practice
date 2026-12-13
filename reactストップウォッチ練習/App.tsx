import React, { useState, useEffect } from 'react';

export default function Stopwatch() {
  const [seconds, setSeconds] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  useEffect(() => {
    if (!isRunning) return;

    const timerId = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    // クリーンアップ関数（タイマーの重複を防ぐ重要ポイント）
    return () => clearInterval(timerId);
  }, [isRunning]);

  const handleReset = () => {
    setIsRunning(false);
    setSeconds(0);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>ストップウォッチ: {seconds} 秒</h2>
      <button onClick={() => setIsRunning(!isRunning)}>
        {isRunning ? 'ストップ' : 'スタート'}
      </button>
      <button onClick={handleReset} style={{ marginLeft: '8px' }}>
        リセット
      </button>
    </div>
  );
}

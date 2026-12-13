import { useState } from 'react';

export function App() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>React + TSX 練習アプリ1</h1>

      <section style={{ marginBottom: '30px' }}>
        <h2>カウンター: {count}</h2>
        <button onClick={() => setCount(count + 1)}>+1 増やす</button>
        <button onClick={() => setCount(count - 1)} style={{ margin: '0 10px' }}>
          -1 減らす
        </button>
        <button onClick={() => setCount(0)}>リセット</button>
      </section>

      <hr />

      <section style={{ marginTop: '30px' }}>
        <h2>文字数カウント</h2>
        <input
          type="text"
          value={text}
          onChange={handleTextChange}
          placeholder="ここに入力してください"
          style={{ padding: '8px', width: '250px' }}
        />
        <p>現在の文字数: <strong>{text.length}</strong> 文字</p>
      </section>
    </div>
  );
}

export default App;
  
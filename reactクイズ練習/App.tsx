import { useState } from 'react';

// 1. クイズ1問分の「型」を定義（TSXらしさのポイント！）
type Quiz = {
  question: string;
  options: string[];
  answerIndex: number;
};

// 2. クイズのデータ（定義した型に従う）
const QUIZ_DATA: Quiz[] = [
  {
    question: 'TSXの「T」は何の略？',
    options: ['Text', 'TypeScript', 'Template'],
    answerIndex: 1,
  },
  {
    question: 'Reactで状態（データ）を管理するフックは？',
    options: ['useState', 'useEffect', 'useRef'],
    answerIndex: 0,
  },
  {
    question: 'JSX内でJavaScriptの変数を埋め込む記号は？',
    options: ['( )', '[ ]', '{ }'],
    answerIndex: 2,
  },
];

export default function App() {
  // 現在の問題番号（0からスタート）
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  // 正解数
  const [score, setScore] = useState<number>(0);
  // クイズが終わったかどうかのフラグ
  const [isFinished, setIsFinished] = useState<boolean>(false);

  // 選択肢ボタンが押されたときの処理
  const handleAnswer = (selectedIndex: number) => {
    // 正解ならスコアを+1
    if (selectedIndex === QUIZ_DATA[currentIndex].answerIndex) {
      setScore(score + 1);
    }

    // 次の問題があるかチェック
    const nextIndex = currentIndex + 1;
    if (nextIndex < QUIZ_DATA.length) {
      setCurrentIndex(nextIndex);
    } else {
      setIsFinished(true);
    }
  };

  // 最初からやり直す処理
  const handleRestart = () => {
    setCurrentIndex(0);
    setScore(0);
    setIsFinished(false);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>TSX ミニクイズ</h1>

      {/* 終わっているかどうかで画面を切り替え（三項演算子） */}
      {isFinished ? (
        <div>
          <h2>結果発表！</h2>
          <p>
            {QUIZ_DATA.length}問中、{score}問正解でした！
          </p>
          <button onClick={handleRestart}>もう一度挑戦する</button>
        </div>
      ) : (
        <div>
          <p>
            第 {currentIndex + 1} 問 / 全 {QUIZ_DATA.length} 問
          </p>
          <h3>{QUIZ_DATA[currentIndex].question}</h3>

          {/* 選択肢をボタンとして並べる（map処理） */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxWidth: '250px' }}>
            {QUIZ_DATA[currentIndex].options.map((option, index) => (
              <button key={index} onClick={() => handleAnswer(index)}>
                {option}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}


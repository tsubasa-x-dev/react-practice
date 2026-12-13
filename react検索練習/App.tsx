import React, { useState } from 'react';

type Item = {
  id: number;
  name: string;
  category: string;
};

const ITEMS: Item[] = [
  { id: 1, name: 'りんご', category: '果物' },
  { id: 2, name: 'にんじん', category: '野菜' },
  { id: 3, name: 'バナナ', category: '果物' },
  { id: 4, name: 'キャベツ', category: '野菜' },
];

export default function SearchFilter() {
  const [query, setQuery] = useState<string>('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const filteredItems = ITEMS.filter((item) =>
    item.name.includes(query)
  );

  return (
    <div style={{ padding: '20px' }}>
      <h2>食材検索</h2>
      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder="名前を入力..."
      />
      <ul>
        {filteredItems.map((item) => (
          <li key={item.id}>
            {item.name}（{item.category}）
          </li>
        ))}
      </ul>
    </div>
  );
}

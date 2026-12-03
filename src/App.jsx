import React, { useState, useMemo, useCallback } from 'react';
import './App.css';

function App() {
  const [input, setInput] = useState('');

  // useMemo: Memorize the input value
  const memoValue = useMemo(() => {
    return input;
  }, [input]);

  // useCallback: Memorize the button function
  const handleClick = useCallback(() => {
    setInput('Hello React');
  }, []);

  return (
    <div>
      <input
        type="text"
        value={memoValue}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={handleClick}>Set Value</button>
    </div>
  );
}

export default App;

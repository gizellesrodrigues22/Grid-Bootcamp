import { useState } from 'react';

const gridData = [];
for (let row = 0; row < 10; row++) {
  for (let col = 0; col < 10; col++) {
    gridData.push({ id: `${row}-${col}`, row, col });
  }
}

function App() {
  
  const [position, setPosition] = useState({ row: 0, col: 0 });

  // Función de mover la selección
  const move = (dirRow, dirCol) => {
    const nextRow = position.row + dirRow;
    const nextCol = position.col + dirCol;

    if (nextRow >= 0 && nextRow < 10 && nextCol >= 0 && nextCol < 10) {
      setPosition({ row: nextRow, col: nextCol });
    } else {
      console.log("Movimiento fuera de límite");
    }
  };

  return (
    <div className="container">
      <h1 className="title">Grid Game</h1>

      <div className="grid-board">
        {gridData.map((cell) => {
          const isSelected = position.row === cell.row && position.col === cell.col;
          return (
            <div
              key={cell.id}
              onClick={() => setPosition({ row: cell.row, col: cell.col })}
              className={isSelected ? "cell selected" : "cell"}
            />
          );
        })}
      </div>

      <div className="controls">
        <button onClick={() => move(0, -1)}>⬅</button>
        <button onClick={() => move(0, 1)}>➡</button>
        <button onClick={() => move(-1, 0)}>⬆</button>
        <button onClick={() => move(1, 0)}>⬇</button>
      </div>
    </div>
  );
}

export default App;
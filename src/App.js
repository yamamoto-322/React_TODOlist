import { useState } from 'react';
import TodoList from './TodoList';
function App() {
  const [todos, setTodos] = useState(["Todo1", "Todo2"]);

  return (
    <div>
      <TodoList todos={todos} />
      <input type="text"/>
      <button>追加</button>
      <button>削除</button>
      <div>残りのタスク：0</div>
    </div>
  );
}

export default App;

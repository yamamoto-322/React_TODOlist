import { useState, useRef } from 'react';
import TodoList from './components/TodoList';
import {v4 as uuidv4} from 'uuid';

type TodoType = {
  id: string;
  name: string;
  completed: boolean;
};

function App() {
  const [todos, setTodos] = useState<TodoType[]>([]);

  const todoNameRef = useRef<HTMLInputElement>(null);

  const handleAddTodo = () => {
    if(!todoNameRef.current)return;
    const name = todoNameRef.current.value;
    if (name === "") return;
    setTodos((prevTodos) => {
      return [...prevTodos, {id: uuidv4(), name: name, completed: false}];
    });
    todoNameRef.current.value = "";
  };

  const toggleTodo = (id: string) => {
    const newTodos = [...todos];
    const todo = newTodos.find((todo) => todo.id === id);
    if (!todo) return;
    todo.completed = !todo.completed;
    setTodos(newTodos);
  }

 const handleClear = () => {
  const newTodos = todos.filter((todo) => !todo.completed);
  setTodos(newTodos);
 };
  return (
    <div>
      <input type="text" ref={todoNameRef} />
      <button onClick={handleAddTodo}>タスクの追加</button>
      <button onClick={handleClear}>完了したタスクの削除</button>
      <TodoList todos={todos} toggleTodo= {toggleTodo} />
      <div>残りのタスク：{todos.filter((todo) => !todo.completed).length}</div>
    </div>
  );
}

export default App;

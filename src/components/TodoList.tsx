import React from 'react'
import Todo from './Todo';

type TodoType = {
    id: string
    name: string
    completed: boolean
}

type Props = {
    todos: TodoType[]
    toggleTodo: (id: string) => void;
}

const TodoList = ({todos, toggleTodo}: Props) => {
  return todos.map((todo) => (<Todo todo={todo} key = {todo.id} toggleTodo={toggleTodo}/>));

};

export default TodoList;
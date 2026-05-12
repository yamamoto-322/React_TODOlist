import React from 'react'

type TodoType = {
    id: string
    name: string
    completed: boolean
}

type Props = {
    todo: TodoType
    toggleTodo: (id: string) => void;
}

const Todo = ({ todo, toggleTodo}: Props) => {
    const handleTodoClick =()=>{
        toggleTodo(todo.id);
    }
  return (
    <div>
        <label>
            <input type= "checkbox" checked = {todo.completed} readOnly onChange = {handleTodoClick}/>
        </label>    
        {todo.name}
    </div>
  )
}

export default Todo;
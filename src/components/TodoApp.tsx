import React, { useState } from 'react'

type Todo = {
  id: number
  title: string
  completed: boolean
}

const TodoApp = () => {
  // Input text for adding/updating a todo
  const [text, setText] = useState('')
  // List of todos
  const [todoList, setTodoList] = useState<Todo[]>([])
  // Stores the todo id currently being edited
  const [editId, setEditId] = useState<number | null>(null)

  // Update input state whenever the user types
  const handleTodoInput = (event: React.ChangeEvent<HTMLInputElement>) => {
    setText(event.target.value)
  }

  // Add a new todo or update an existing one
  const handleTodoList = () => {
    // Do nothing if input is empty
    if (text === '') return

    // Update existing todo when edit mode is active
    if (editId !== null) {
      setTodoList((prev) =>
        prev.map((item) =>
          item.id === editId ? { ...item, title: text } : item
        )
      )
      setEditId(null)
    } else {
      // Create a new todo object
      const newTodo: Todo = {
        id: Date.now(),
        title: text,
        completed: false
      }
      // Append new todo to the list
      setTodoList((prev) => [...prev, newTodo])
    }

    // Clear input after submit/update
    setText('')
  }

  // Remove a todo by id
  const deleteTodoList = (id: number) => {
    setTodoList((prev) => prev.filter((item) => item.id !== id))
    // Reset edit mode if the deleted item was being edited
    if (editId === id) {
      setEditId(null)
      setText('')
    }
  }

  // Load selected todo text into input for editing
  const updateTodo = (id: number) => {
    const itemToEdit = todoList.find((item) => item.id === id)
    if (!itemToEdit) return
    setText(itemToEdit.title)
    setEditId(id)
  }

  return (
    <div>
      <div>ToDo App</div>
      <div>
        <input
          placeholder="enter todo"
          value={text}
          onChange={handleTodoInput}
        />
        {/* Button changes label based on add vs edit mode */}
        <button onClick={handleTodoList}>
          {editId !== null ? 'Update' : 'Submit'}
        </button>
      </div>

      <div>
        <div>ToDos List</div>
        {/* Render all todos */}
        {todoList.map((value) => (
          <div key={value.id}>
            {value.title}
            <button onClick={() => deleteTodoList(value.id)}>Delete</button>
            <button onClick={() => updateTodo(value.id)}>Update</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TodoApp
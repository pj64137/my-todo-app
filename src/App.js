import { useState, useEffect } from "react";

function App() {
  // Counter state
  const [count, setCount] = useState(0);

  // Todo states (LOAD from localStorage)
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState(() => {
    return JSON.parse(localStorage.getItem("todos")) || [];
  });
  const [editIndex, setEditIndex] = useState(null);

  // Save to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Edit function
  function editTask(index) {
    setTask(todos[index]);
    setEditIndex(index);
  }

  // Delete function
  function deleteTask(indexToDelete) {
    setTodos(todos.filter((_, index) => index !== indexToDelete));
  }

  // Add / Update function
  function handleAddOrUpdate() {
    if (task.trim() === "") return;

    if (editIndex !== null) {
      const updatedTodos = [...todos];
      updatedTodos[editIndex] = task;
      setTodos(updatedTodos);
      setEditIndex(null);
    } else {
      setTodos([...todos, task]);
    }

    setTask("");
  }

  return (
    <div>
      {/* COUNTER */}
      <h1>Counter App</h1>
      <h2>{count}</h2>

      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)}>Decrease</button>
      <button onClick={() => setCount(0)}>Reset</button>

      {/* TODO */}
      <h1>Todo App</h1>

      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="enter task"
      />

      <button onClick={handleAddOrUpdate}>
        {editIndex !== null ? "Update Task" : "Add Task"}
      </button>

      <ul>
        {todos.map((item, index) => (
          <li key={index}>
            {item}

            <button onClick={() => editTask(index)}>✏️ Edit</button>
            <button onClick={() => deleteTask(index)}>❌ Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
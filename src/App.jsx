import { useState, useEffect } from "react";

function App() {

  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("todos"));
    if (saved) setTodos(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {

    if (task.trim() === "") return;

    if (editId) {
      setTodos(
        todos.map(todo =>
          todo.id === editId ? { ...todo, text: task } : todo
        )
      );
      setEditId(null);
    } else {

      const newTodo = {
        id: Date.now(),
        text: task,
        completed: false
      };

      setTodos([...todos, newTodo]);
    }

    setTask("");
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const editTodo = (todo) => {
    setTask(todo.text);
    setEditId(todo.id);
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  return (

    <div className="container">

      <h1>React Todo App</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={addTodo}>
          {editId ? "Update" : "Add"}
        </button>

      </div>

      <ul className="todo-list">

        {todos.map(todo => (

          <li key={todo.id} className="todo-item">

            <span
              className={todo.completed ? "completed" : ""}
              onClick={() => toggleTodo(todo.id)}
            >
              {todo.text}
            </span>

            <div className="buttons">

              <button onClick={() => editTodo(todo)}>
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => deleteTodo(todo.id)}
              >
                Delete
              </button>

            </div>

          </li>

        ))}

      </ul>

    </div>

  );
}

export default App;
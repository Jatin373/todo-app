import React, { useEffect, useState } from "react";

function TodoApp() {

  const [task, setTask] = useState("");

  const [todos, setTodos] = useState([]);

  const [editId, setEditId] = useState(null);

  const [darkMode, setDarkMode] = useState(false);

  // Dark Mode Toggle

  useEffect(() => {

    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

  }, [darkMode]);

  // Add / Update Task

  const addTask = () => {

    if (task.trim() === "") return;

    if (editId !== null) {

      const updatedTodos = todos.map((todo) =>
        todo.id === editId
          ? { ...todo, text: task }
          : todo
      );

      setTodos(updatedTodos);

      setEditId(null);

    } else {

      const newTask = {
        id: Date.now(),
        text: task,
      };

      setTodos([...todos, newTask]);
    }

    setTask("");
  };

  // Delete Task

  const deleteTask = (id) => {

    const filteredTodos = todos.filter(
      (todo) => todo.id !== id
    );

    setTodos(filteredTodos);
  };

  // Edit Task

  const editTask = (todo) => {

    setTask(todo.text);

    setEditId(todo.id);
  };

  return (

    <div className="min-h-screen flex justify-center items-center p-4 bg-gray-100 dark:bg-gray-900 transition-all duration-300">

      <div className="w-full max-w-lg bg-white dark:bg-gray-800 shadow-2xl rounded-2xl p-5 sm:p-8">

        {/* Header */}

        <div className="flex justify-between items-center mb-6">

          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white">
            Todo App
          </h1>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="bg-black dark:bg-white text-white dark:text-black px-4 py-2 rounded-lg text-sm"
          >
            {darkMode ? "Light" : "Dark"}
          </button>

        </div>

        {/* Input */}

        <div className="flex flex-col sm:flex-row gap-3 mb-6">

          <input
            type="text"
            placeholder="Enter task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className="border dark:border-gray-600 bg-white dark:bg-gray-700 dark:text-white w-full p-3 rounded-lg outline-none"
          />

          <button
            onClick={addTask}
            className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-3 rounded-lg"
          >
            {editId ? "Update" : "Add"}
          </button>

        </div>

        {/* Task List */}

        <div className="space-y-4">

          {todos.length === 0 ? (

            <p className="text-center text-gray-500 dark:text-gray-300">
              No Tasks Added
            </p>

          ) : (

            todos.map((todo) => (

              <div
                key={todo.id}
                className="bg-gray-100 dark:bg-gray-700 p-4 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3"
              >

                <p className="text-gray-800 dark:text-white break-words">
                  {todo.text}
                </p>

                <div className="flex gap-2 w-full sm:w-auto">

                  <button
                    onClick={() => editTask(todo)}
                    className="bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-2 rounded-lg w-full sm:w-auto"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteTask(todo.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg w-full sm:w-auto"
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))
          )}

        </div>

      </div>

    </div>
  );
}

export default TodoApp;
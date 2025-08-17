import React, { useState, useEffect } from "react";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";
import type { Todo } from "./TodoList";
import TodoFilters from "./TodoFilters";
import TodoFooter from "./TodoFooter";

const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text: string) => {
    setTodos([
      ...todos,
      { id: Date.now(), text, completed: false },
    ]);
  };

  const toggleComplete = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const editTodo = (id: number, newText: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  };

  const clearCompleted = () => {
    setTodos(todos.filter((todo) => !todo.completed));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-300 via-purple-300 to-pink-300 p-5">
      <div className="bg-white shadow-2xl rounded-3xl p-8 max-w-xl w-full">
        <h1 className="text-4xl font-extrabold text-center bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 text-transparent bg-clip-text mb-6">
          ✨ Todo List
        </h1>
        <TodoForm addTodo={addTodo} />
        <TodoFilters filter={filter} setFilter={setFilter} count={todos.length} />
        <TodoList
          todos={filteredTodos}
          toggleComplete={toggleComplete}
          deleteTodo={deleteTodo}
          editTodo={editTodo}
        />
        <TodoFooter
          leftCount={todos.filter((todo) => !todo.completed).length}
          clearCompleted={clearCompleted}
        />
      </div>
    </div>
  );
};

export default App;

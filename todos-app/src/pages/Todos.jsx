import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { todoService } from "../services/todo.service";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import TodoList from "../components/todos/TodoList";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";

export default function Todos() {
  const { currentUser } = useAuth();
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  const loadTodos = async () => {
    const snapshot = await todoService.getTodosByUser(currentUser.uid);
    const todosList = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    setTodos(todosList);
  };

  useEffect(() => {
    loadTodos();
  }, [currentUser]);

  const addTodo = async () => {
    if (!newTodo.trim()) return;
    await todoService.createTodo(currentUser.uid, newTodo);
    setNewTodo("");
    loadTodos();
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 container mx-auto py-8 px-4">
        <div className="flex gap-2 mb-6">
          <Input
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="Add a new todo..."
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
          />
          <Button onClick={addTodo}>Add</Button>
        </div>
        <TodoList todos={todos} reloadTodos={loadTodos} />
      </main>
      <Footer />
    </div>
  );
}
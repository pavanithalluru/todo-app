import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Tabs,
  Tab,
  Paper,
} from "@mui/material";
import TodoForm from "./Components/TodoForm";
import TodoList from "./Components/TodoList";

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const filteredTodos = todos.filter((todo) => {
    if (filter === "completed") return todo.completed;
    if (filter === "pending") return !todo.completed;
    return true;
  });

  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
        <Typography variant="h4" align="center" gutterBottom>
          Todo App
        </Typography>

        {/* Input Form */}
        <TodoForm todos={todos} setTodos={setTodos} />

        {/* Filter Tabs */}
        <Tabs
          value={filter}
          onChange={(e, newValue) => setFilter(newValue)}
          centered
          sx={{ mt: 1 }}
        >
          <Tab label="All" value="all" />
          <Tab label="Completed" value="completed" />
          <Tab label="Pending" value="pending" />
        </Tabs>

        {/* Todo List */}
        <TodoList todos={filteredTodos} setTodos={setTodos} />
      </Paper>
    </Container>
  );
}

export default App;

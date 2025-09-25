import React from "react";
import { List } from "@mui/material";
import TodoItem from "./TodoItem";

function TodoList({ todos, setTodos }) {
  return (
    <List sx={{ mt: 2 }}>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} todos={todos} setTodos={setTodos} />
      ))}
    </List>
  );
}

export default TodoList;

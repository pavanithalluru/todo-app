import React, { useState } from "react";
import {
  ListItem,
  ListItemText,
  Checkbox,
  IconButton,
  TextField,
  Button,
} from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";

function TodoItem({ todo, todos, setTodos }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const toggleComplete = () => {
    setTodos(
      todos.map((t) =>
        t.id === todo.id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteTodo = () => {
    setTodos(todos.filter((t) => t.id !== todo.id));
  };

  const saveEdit = () => {
    if (!editText.trim()) return;
    setTodos(
      todos.map((t) => (t.id === todo.id ? { ...t, text: editText } : t))
    );
    setIsEditing(false);
  };

  return (
    <ListItem
      secondaryAction={
        isEditing ? null : (
          <>
            <IconButton onClick={() => setIsEditing(true)} edge="end">
              <Edit />
            </IconButton>
            <IconButton onClick={deleteTodo} edge="end">
              <Delete />
            </IconButton>
          </>
        )
      }
    >
      {isEditing ? (
        <>
          <TextField
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            size="small"
            sx={{ flex: 1, mr: 1 }}
          />
          <Button onClick={saveEdit} variant="contained" size="small">
            Save
          </Button>
          <Button
            onClick={() => setIsEditing(false)}
            variant="outlined"
            size="small"
            sx={{ ml: 1 }}
          >
            Cancel
          </Button>
        </>
      ) : (
        <>
          <Checkbox checked={todo.completed} onChange={toggleComplete} />
          <ListItemText
            primary={todo.text}
            sx={{
              textDecoration: todo.completed ? "line-through" : "none",
            }}
          />
        </>
      )}
    </ListItem>
  );
}

export default TodoItem;

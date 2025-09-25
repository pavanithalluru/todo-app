import React, { useState } from "react";
import { TextField, Button, Stack } from "@mui/material";

function TodoForm({ todos, setTodos }) {
  const [input, setInput] = useState("");

  const addTodo = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
    setInput("");
  };

  return (
    <form onSubmit={addTodo}>
      <Stack direction="row" spacing={2} mt={2} mb={2}>
        <TextField
          fullWidth
          label="Add a task"
          variant="outlined"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <Button type="submit" variant="contained" color="primary">
          Add
        </Button>
      </Stack>
    </form>
  );
}

export default TodoForm;

import React, { useState } from "react";
import "./TodoList.css";

const TodoList = () => {
  const [todos, setTodos] = useState([]); // [{heading, lists: []}]
  const [headingInput, setHeadingInput] = useState("");
  const [listInputs, setListInputs] = useState({}); // {0: "buy milk", 1: "do homework"}

  // Add a heading
  const handleAddTodo = () => {
    if (headingInput.trim() !== "") {
      setTodos([...todos, { heading: headingInput, lists: [] }]);
      setHeadingInput("");
    }
  };

  // Delete a heading
  const handleDeleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  // Add list item under a heading
  const handleAddList = (index) => {
    if (listInputs[index] && listInputs[index].trim() !== "") {
      const newTodos = [...todos];
      newTodos[index].lists.push(listInputs[index]);
      setTodos(newTodos);
      setListInputs({ ...listInputs, [index]: "" }); // clear input
    }
  };

  return (
    <div className="todo-container">
      <h1 className="title">My Todo List</h1>

      {/* Heading input */}
      <div className="input-container">
        <input
          type="text"
          className="heading-input"
          placeholder="Enter heading"
          value={headingInput}
          onChange={(e) => setHeadingInput(e.target.value)}
        />
        <button className="add-list-button" onClick={handleAddTodo}>
          Add Heading
        </button>
      </div>

      {/* Render each heading card */}
      <div className="todo_main">
        {todos.map((todo, index) => (
          <div key={index} className="todo-card">
            <div className="heading_todo">
              <h3>{todo.heading}</h3>
              <button
                className="delete-button-heading"
                onClick={() => handleDeleteTodo(index)}
              >
                Clear
              </button>
            </div>

            {/* Input for list items under this heading */}
            <div className="add_list">
              <input
                type="text"
                className="list-input"
                placeholder="Add List"
                value={listInputs[index] || ""}
                onChange={(e) =>
                  setListInputs({ ...listInputs, [index]: e.target.value })
                }
              />
              <button
                className="add-list-button"
                onClick={() => handleAddList(index)}
              >
                Add List
              </button>
            </div>

            {/* Show list items */}
            <ul>
              {todo.lists.map((list, listIndex) => (
                <li key={listIndex} className="todo_inside_list">
                  <p>{list}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TodoList;

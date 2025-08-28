import React, { useReducer, useEffect, useState } from "react";

const todoReducer = (state:any, action:any) => {
  switch (action.type) {
    case "SET_TODOS":
      return action.payload;
    case "ADD_TODO":
      return [...state, action.payload];
    case "DELETE_TODO":
      return state.filter((_, index) => index !== action.payload);
    default:
      return state;
  }
};

const getLocalTodos = () => {
  const data = localStorage.getItem("todos");
  return data ? JSON.parse(data) : [];
};

export default function Exercise07va08() {
  const [todos, dispatch] = useReducer(todoReducer, [], getLocalTodos);
  const [input, setInput] = useState("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleAdd = () => {
    if (input.trim() === "") return;
    dispatch({ type: "ADD_TODO", payload: input.trim() });
    setInput("");
  };

  const handleDelete = (index:number) => {
    const confirmDelete = window.confirm("Bạn có chắc muốn xóa công việc này?");
    if (confirmDelete) {
      dispatch({ type: "DELETE_TODO", payload: index });
    }
  };

  return (
    <div style={{ width: "300px", margin: "50px auto" }}>
      <input
        type="text"
        placeholder="Nhập tên công việc"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{ width: "100%", padding: "5px" }}
      />
      <button
        onClick={handleAdd}
        style={{
          marginTop: "10px",
          width: "100%",
          backgroundColor: "blue",
          color: "white",
          padding: "5px",
          border: "none",
          borderRadius: "4px",
        }}
      >
        Thêm
      </button>

      <ul style={{ listStyle: "none", padding: 0, marginTop: "15px" }}>
        {todos.map((todo, index) => (
          <li
            key={index}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "8px",
              border: "1px solid #ccc",
              marginBottom: "5px",
              borderRadius: "4px",
            }}
          >
            {todo}
            <button
              onClick={() => handleDelete(index)}
              style={{
                backgroundColor: "red",
                color: "white",
                border: "none",
                padding: "5px 10px",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Xóa
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

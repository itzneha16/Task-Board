import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:8000";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const fetchTasks = async () => {
    const res = await axios.get(`${API}/tasks`);
    setTasks(res.data);
  };

  const addTask = async () => {
    if (!title.trim()) return;
    await axios.post(`${API}/tasks`, { title, completed: false });
    setTitle("");
    fetchTasks();
  };

  const toggleTask = async (index) => {
    await axios.put(`${API}/tasks/${index}`);
    fetchTasks();
  };

  const deleteTask = async (index) => {
    await axios.delete(`${API}/tasks/${index}`);
    fetchTasks();
  };

  // ⭐ AI TASK SUGGESTION
  const suggestTask = async () => {
    const res = await axios.get(`${API}/suggest-task`);
    setTitle(res.data.title);
  };

  const progress =
    tasks.length === 0
      ? 0
      : Math.round(
          (tasks.filter((t) => t.completed).length / tasks.length) * 100
        );

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div style={{
      padding: 20,
      maxWidth: 600,
      margin: "40px auto",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <h1 style={{ textAlign: "center", color: "#4a90e2" }}>📝 Study Task Board</h1>

      {/* Input + Buttons */}
      <div style={{
        display: "flex",
        gap: "10px",
        marginBottom: "20px"
      }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter task"
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc",
            fontSize: "16px"
          }}
        />
        <button
          onClick={addTask}
          style={{
            padding: "10px 15px",
            backgroundColor: "#4a90e2",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Add
        </button>
        <button
          onClick={suggestTask}
          style={{
            padding: "10px 15px",
            backgroundColor: "#f5a623",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          🤖 Suggest
        </button>
      </div>

      {/* Progress bar */}
      <div style={{
        height: "20px",
        width: "100%",
        backgroundColor: "#eee",
        borderRadius: "10px",
        marginBottom: "20px",
        overflow: "hidden"
      }}>
        <div style={{
          height: "100%",
          width: `${progress}%`,
          backgroundColor: "#4a90e2",
          borderRadius: "10px",
          transition: "width 0.3s"
        }}></div>
      </div>
      <p style={{ textAlign: "right", marginBottom: "20px" }}><b>Progress:</b> {progress}%</p>

      {/* Task list */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.map((task, index) => (
          <li
            key={index}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "12px 15px",
              marginBottom: "10px",
              borderRadius: "8px",
              backgroundColor: task.completed ? "#d4edda" : "#f8d7da",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
              transition: "transform 0.2s",
              cursor: "pointer"
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.02)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(index)}
                style={{ width: "18px", height: "18px", cursor: "pointer" }}
              />
              <span style={{
                fontWeight: "bold",
                textDecoration: task.completed ? "line-through" : "none"
              }}>
                {task.title}
              </span>
            </div>
            <button
              onClick={() => deleteTask(index)}
              style={{
                backgroundColor: "#e74c3c",
                color: "white",
                border: "none",
                borderRadius: "5px",
                padding: "5px 10px",
                cursor: "pointer"
              }}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

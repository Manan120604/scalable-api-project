import { useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5000/api/v1";

function App() {
  const [isLogin, setIsLogin] = useState(true);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");

  const [tasks, setTasks] = useState([]);

  const token = localStorage.getItem("token");

  const register = async () => {
    try {
      const res = await axios.post(`${API}/auth/register`, {
        name,
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      alert("Registration Successful");
    } catch (err) {
      alert(err.response?.data?.message || "Registration Failed");
    }
  };

  const login = async () => {
    try {
      const res = await axios.post(`${API}/auth/login`, {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      alert("Login Successful");
    } catch (err) {
      alert(err.response?.data?.message || "Login Failed");
    }
  };

  const createTask = async () => {
    try {
      await axios.post(
        `${API}/tasks`,
        {
          title: taskTitle,
          description: taskDescription,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      alert("Task Created");
      getTasks();
    } catch (err) {
      alert("Failed");
    }
  };

  const getTasks = async () => {
    try {
      const res = await axios.get(`${API}/tasks`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      setTasks(res.data.tasks);
    } catch (err) {
      alert("Cannot Fetch Tasks");
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API}/tasks/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      getTasks();
    } catch (err) {
      alert("Delete Failed");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  if (!token) {
    return (
      <div style={{ padding: "40px" }}>
        <h1>Scalable API Project</h1>

        <button onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "Switch To Register" : "Switch To Login"}
        </button>

        <br />
        <br />

        {!isLogin && (
          <input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        )}

        <br />
        <br />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br />
        <br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <br />
        <br />

        {isLogin ? (
          <button onClick={login}>Login</button>
        ) : (
          <button onClick={register}>Register</button>
        )}
      </div>
    );
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>Dashboard</h1>

      <button onClick={logout}>Logout</button>

      <hr />

      <h2>Create Task</h2>

      <input
        placeholder="Task Title"
        value={taskTitle}
        onChange={(e) => setTaskTitle(e.target.value)}
      />

      <br />
      <br />

      <input
        placeholder="Task Description"
        value={taskDescription}
        onChange={(e) => setTaskDescription(e.target.value)}
      />

      <br />
      <br />

      <button onClick={createTask}>Create Task</button>

      <button onClick={getTasks} style={{ marginLeft: "10px" }}>
        Load Tasks
      </button>

      <hr />

      <h2>Tasks</h2>

      {tasks.map((task) => (
        <div
          key={task._id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <h3>{task.title}</h3>

          <p>{task.description}</p>

          <p>Status: {task.status}</p>

          <button onClick={() => deleteTask(task._id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;
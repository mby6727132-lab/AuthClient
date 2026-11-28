import React, { useEffect, useState } from 'react';
import service from './service.js';

function App() {
  const [newTodo, setNewTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("access_token")); 
  const [username, setUsername] = useState(""); 
  const [password, setPassword] = useState("");

  async function getTodos() {
    const todos = await service.getTasks();
    setTodos(todos);
  }

  async function createTodo(e) {
    e.preventDefault();
    await service.addTask(newTodo);
    setNewTodo("");
    await getTodos();
  }

  async function updateCompleted(todo, isComplete) {
    await service.setCompleted(todo.id, isComplete);
    await getTodos();
  }

  async function deleteTodo(id) {
    await service.deleteTask(id);
    await getTodos();
  }

  async function handleLogin() {
    try {
      await service.login(username, password);
      setIsLoggedIn(true);
    } catch {
      alert("שם משתמש או סיסמה שגויים");
    }
  }

  async function handleRegister() {
    try {
      await service.register(username, password);
      await handleLogin();
    } catch {
      alert("ההרשמה נכשלה");
    }
  }

  function handleLogout() {
    service.logout();
    setIsLoggedIn(false);
    setTodos([]);
  }

  useEffect(() => {
    if (isLoggedIn) getTodos(); 
  }, [isLoggedIn]);

  if (!isLoggedIn) {
    return (
      <>
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, display: "flex", justifyContent: "center", padding: "12px", backgroundColor: "#f5f5f5", zIndex: 10 }}>          <div style={{ position: "fixed", top: 0, left: 0, right: 0, display: "flex", justifyContent: "center", gap: "12px", padding: "12px", backgroundColor: "#f5f5f5", zIndex: 10 }}>
          <button style={{ padding: "8px 20px", backgroundColor: "#b83f45", color: "white", border: "none", borderRadius: "6px", fontSize: "16px", cursor: "pointer" }} onClick={handleLogin}>התחבר</button>
          <button style={{ padding: "8px 20px", backgroundColor: "#b83f45", color: "white", border: "none", borderRadius: "6px", fontSize: "16px", cursor: "pointer" }} onClick={handleRegister}>הירשם</button>
        </div>
        </div>
        <section className="todoapp" style={{ marginTop: "190px" }}>          <header className="header">
          <h1>login</h1>
          <input className="new-todo" placeholder="שם משתמש" value={username} onChange={(e) => setUsername(e.target.value)} />
          <input className="new-todo" type="password" placeholder="סיסמה" value={password} onChange={(e) => setPassword(e.target.value)} />
        </header>
        </section>
      </>
    );
  }

  return (
    <section className="todoapp">
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, display: "flex", justifyContent: "center", padding: "12px", backgroundColor: "#f5f5f5", zIndex: 10 }}>
        <button style={{ padding: "8px 20px", backgroundColor: "#b83f45", color: "white", border: "none", borderRadius: "6px", fontSize: "16px", cursor: "pointer" }} onClick={handleLogout}>התנתק</button>
      </div>
      <header className="header">
        <h1>todos</h1>
        <form onSubmit={createTodo}>
          <input className="new-todo" placeholder="Well, let's take on the day" value={newTodo} onChange={(e) => setNewTodo(e.target.value)} />
        </form>
      </header>
      <section className="main" style={{ display: "block" }}>
        <ul className="todo-list">
          {todos.map(todo => {
            return (
              <li className={todo.isComplete ? "completed" : ""} key={todo.id}>
                <div className="view">
                  <input className="toggle" type="checkbox" defaultChecked={todo.isComplete} onChange={(e) => updateCompleted(todo, e.target.checked)} />
                  <label>{todo.name}</label>
                  <button className="destroy" onClick={() => deleteTodo(todo.id)}></button>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </section >
  );
}

export default App;
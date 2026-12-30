import { useState } from "react";

export default function LogIn({ onLogIn, goToSignUp }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [result, setResult] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      // This address must match your route in app.js
      const response = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username, password: password }),
      });
      const data = await response.json();
      if (response.ok) {
        onLogIn(data.username);
      } else {
        setResult(data.error);
      }
    } catch (error) {
      setResult("Something went wrong. Please try again.");
    }
  }

  return (
    <main className="page">
      <h1 className="logo">
        <span>anon</span>msg
      </h1>
      <form className="form" onSubmit={handleSubmit}>
        <h2>Log in</h2>

        <label htmlFor="username">Username</label>
        <input
          id="username"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck="false"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        <button>Log in</button>
        <p className="result" role="status">
          {result}
        </p>
        <button type="button" className="link" onClick={goToSignUp}>
          Create account
        </button>
      </form>
    </main>
  );
}

import { useState } from "react";

export default function SignUp({ goToLogIn }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [result, setResult] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      const response = await fetch("http://localhost:3000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username, password: password }),
      });
      const data = await response.json();
      if (response.ok) {
        setResult("Welcome, " + data.username);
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
        <h2>Sign up</h2>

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
          autoComplete="new-password"
          aria-describedby="password-hint"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        <p id="password-hint" className="hint">
          At least 8 characters
        </p>

        <button>Sign up</button>
        <p className="result" role="status">
          {result}
        </p>
        <button type="button" className="link" onClick={goToLogIn}>
          Log in instead
        </button>
      </form>
    </main>
  );
}

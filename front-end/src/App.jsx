import { useState } from "react";
import LogIn from "./LogIn.jsx";
import SignUp from "./SignUp.jsx";
import Inbox from "./Inbox.jsx";

export default function App() {
  const [page, setPage] = useState("login");
  const [username, setUsername] = useState("");
  function handleLogIn(name) {
    setUsername(name);
    setPage("inbox");
  }
  if (page === "signup") {
    return <SignUp goToLogIn={() => setPage("login")} />;
  }
  if (page === "inbox") {
    return <Inbox username={username} />;
  }
  return <LogIn onLogIn={handleLogIn} goToSignUp={() => setPage("signup")} />;
}

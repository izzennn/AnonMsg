// A placeholder until we build the real inbox.
export default function Inbox({ username }) {
  return (
    <main className="page">
      <h1 className="logo">
        <span>anon</span>msg
      </h1>
      <h2>Hi, {username}</h2>
      <p>Your messages will show up here.</p>
    </main>
  );
}

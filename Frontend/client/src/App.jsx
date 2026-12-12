import { useState, useEffect } from "react";
import "./App.css";

const API = "http://localhost:5000/api/auth";

export default function App() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");
  const [user, setUser] = useState(null);
  const [msgType, setMsgType] = useState("error");
  const call = (path, method = "POST", body) =>
    fetch(`${API}/${path}`, {
      method,
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: body ? JSON.stringify(body) : undefined,
    });

  const loadUser = async () => {
    const res = await call("me", "GET");
    setUser(res.ok ? await res.json() : null);
  };

  useEffect(() => {
    loadUser();
  }, []);

  const submit = async (path) => {
    try {
      const res = await call(path, "POST", form);
      const data = await res.json();
      setMsg(data.message);
      setMsgType(res.ok ? "success" : "error");
      if (path === "login" && res.ok) loadUser();
    } catch {
      setMsg("Unexpected server response");
      setMsgType("error");
    }
  };

  const logout = async () => {
    await call("logout");
    setUser(null);
    setMsg("");
  };

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  if (user)
    if (user)
      return (
        <main className="page">
          <div className="card">
            <h1>Welcome back</h1>
            <p className="subtitle">Signed in as {user.email}</p>
            <button className="btn btn-secondary" onClick={logout}>
              Logout
            </button>
          </div>
        </main>
      );

  return (
    <main className="page">
      <form
        className="card"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          submit("login");
        }}
      >
        <h1>Sign in</h1>
        <p className="subtitle">Enter your details to continue</p>

        <label className="field">
          Email
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={change}
            placeholder="you@example.com"
            autoComplete="email"
          />
        </label>

        <label className="field">
          Password
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={change}
            placeholder="At least 8 characters"
            autoComplete="current-password"
          />
        </label>

        <button className="btn btn-primary" type="submit">
          Login
        </button>
        <button
          className="btn btn-secondary"
          type="button"
          onClick={() => submit("register")}
        >
          Create account
        </button>

        {msg && <p className={`message ${msgType}`}>{msg}</p>}
      </form>
    </main>
  );
}

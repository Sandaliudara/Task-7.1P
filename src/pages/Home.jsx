import { useAuth } from "../context/AuthContext.jsx";

export default function Home() {
  const { user, logout } = useAuth();

  return (
    <div style={{ maxWidth: 720, margin: "64px auto", padding: 24 }}>
      <h2>Home</h2>
      <p>Welcome, <strong>{user?.email}</strong></p>
      <button onClick={logout} style={{
        marginTop: 12, padding: 10, borderRadius: 8, border: "1px solid #d1d5db", cursor: "pointer"
      }}>
        Log out
      </button>
    </div>
  );
}

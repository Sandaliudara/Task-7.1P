import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { db } from "../firebase";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
// Optional: import bcrypt from "bcryptjs";

export default function Signup() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName]   = useState("");
  const [email, setEmail]         = useState("");
  const [password, setPassword]   = useState("");
  const [confirm, setConfirm]     = useState("");
  const [err, setErr]             = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setErr("");

    if (password !== confirm) {
      setErr("Passwords do not match.");
      return;
    }

    try {
      const cred = await register(email.trim(), password);

      // const passwordHash = await bcrypt.hash(password, 10); // optional

      await setDoc(doc(db, "users", cred.user.uid), {
        firstName,
        lastName,
        email: email.trim().toLowerCase(),
        // passwordHash,
        createdAt: serverTimestamp(),
      });

      navigate("/login", { replace: true });
    } catch (e) {
      console.error(e);
      setErr("Could not create account. Try a different email.");
    }
  }

  return (
    <div className="auth-shell">
      <div className="card">
        <h2 className="h2">Create a DEV@Deakin Account</h2>
        <form onSubmit={handleSubmit} className="form">
          <label className="label">
            Name*
            <input className="input" value={firstName} onChange={(e)=>setFirstName(e.target.value)} required />
          </label>

          <label className="label">
            Last name*
            <input className="input" value={lastName} onChange={(e)=>setLastName(e.target.value)} required />
          </label>

          <label className="label">
            Email*
            <input className="input" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
          </label>

          <label className="label">
            Password*
            <input className="input" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
          </label>

          <label className="label">
            Confirm password*
            <input className="input" type="password" value={confirm} onChange={(e)=>setConfirm(e.target.value)} required />
          </label>

          {err && <p className="error">{err}</p>}
          <button type="submit" className="btn btn-primary">Create</button>
        </form>

        <p className="small">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}


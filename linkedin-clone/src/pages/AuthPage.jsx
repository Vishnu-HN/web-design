import { useState } from "react";

export default function AuthPage() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes("@")) {
      alert("Enter valid email");
    } else {
      alert(`Welcome, ${email}`);
    }
  };

  return (
    <div>
      <h2>Login / Signup</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="email" 
          placeholder="Enter email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

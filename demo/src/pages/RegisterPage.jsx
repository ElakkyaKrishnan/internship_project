import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function RegisterPage() {

  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {

    if (!username || !password) {
      alert("Please fill all fields");
      return;
    }

    try {

      const response = await fetch(
        'http://localhost:5000/register',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            username,
            password
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      alert("Registration Successful");

      navigate("/login");

    } catch (error) {

      console.log(error);

      alert("Server Error");

    }

  };


  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f3f4f6"
      }}
    >

      <div
        style={{
          width: "350px",
          background: "white",
          padding: "2rem",
          borderRadius: "12px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
        }}
      >

        <h2 style={{ marginBottom: "1.5rem" }}>
          Register
        </h2>

        <input
          className="form-label"
          type="text"
          placeholder="Username"
          value={username}
          autoComplete="off"

          onChange={(e) => setUsername(e.target.value)}
          style={{
            width: "100%",
            padding: "1rem",
            marginBottom: "1rem"
          }}
        />

        <input
          className="form-label"
          type="password"
          placeholder="Password"
          value={password}
          autoComplete="off"

          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "1rem",
            marginBottom: "1rem"
          }}
        />

        <button
          className="btn btn-primary"
          onClick={handleRegister}
          style={{
            width: "100%",
            padding: "1rem",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "8px"
          }}
        >
          Register
        </button>

        <p style={{ marginTop: "1rem" }}>
          Already have an account?

          <Link to="/">
            Login
          </Link>
        </p>

      </div>

    </div>
  );
}
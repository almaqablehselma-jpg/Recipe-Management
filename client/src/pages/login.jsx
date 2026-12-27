import { useState } from "react";

import { apiRequest } from "../api";

function Login({ onAuthenticated }) {

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {

    e.preventDefault();

    setMessage("Logging in...");

    try {

      const data = await apiRequest("/api/auth/login", {

        method: "POST",

        body: JSON.stringify({ email, password }),

      });

      setMessage("Login successful!");

      onAuthenticated(data.user ?? data);

    } catch (error) {

      setMessage(error.message);

    }

  };

  return (

    <main className="form-page">

      <h1>Welcome Back!</h1>

      <p>Login to discover your favorite recipes.</p>

      <form onSubmit={handleLogin}>

        <input

          type="email"

          placeholder="Email"

          value={email}

          onChange={(e) => setEmail(e.target.value)}

          required

        />

        <input

          type="password"

          placeholder="Password"

          value={password}

          onChange={(e) => setPassword(e.target.value)}

          required

        />

        <button type="submit">Login</button>

      </form>

      <p>{message}</p>

    </main>

  );

}

export default Login;
import { useState } from "react";

import { apiRequest } from "../api";

function Register({ onAuthenticated }) {

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");

  const handleRegister = async (e) => {

    e.preventDefault();

    setMessage("Creating account...");

    try {

      const data = await apiRequest("/api/auth/register", {

        method: "POST",

        body: JSON.stringify({ name, email, password }),

      });

      setMessage("Account created successfully!");

      onAuthenticated(data.user ?? data);

    } catch (error) {

      setMessage(error.message);

    }

  };

  return (

    <main className="form-page">

      <h1>Create Account</h1>

      <form onSubmit={handleRegister}>

        <input

          type="text"

          placeholder="Full Name"

          value={name}

          onChange={(e) => setName(e.target.value)}

          required

        />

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

          minLength={6}

          required

        />

        <button type="submit">Register</button>

      </form>

      <p>{message}</p>

    </main>

  );

}

export default Register;
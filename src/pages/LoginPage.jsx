import { useState } from "react";
import { Box, TextField, Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleLogin() {
    setError("");

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Login failed");

      // Save JWT
      localStorage.setItem("token", data.token);

      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  }
  return (
    <Box sx={{ maxWidth: 400, margin: "50px auto", display: "flex", flexDirection: "column", gap: 2 }}>
      <Typography variant="h4" align="center">Login</Typography>
      <TextField label="Email" fullWidth value={email} onChange={e=>setEmail(e.target.value)}/>
      <TextField label="Password" type="password" fullWidth onChange={e=>setPassword(e.target.value)}/>
      
      {error && <Typography color="error">{error}</Typography>}
      
      <Button variant="contained" fullWidth onClick={handleLogin}>
        Login
      </Button>
      <Typography align="center">
        Don't have an account? <Link to="/signup">Signup</Link>
      </Typography>
    </Box>
  );
}

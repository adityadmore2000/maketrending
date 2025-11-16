import { useState } from "react";
import { Box, TextField, Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
 
  async function handleSignup(){
    setError("");
    try{
      const res = await fetch(`${import.meta.env.VITE_API_URL}/register`,{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
          email,
          password,
          username:name,
        }),
      });
      const data = await res.json();
      if(!res.ok) throw new Error(data.error || "Signup failed");
      alert("Signup Success!");
    }
    catch(err){
      setError(err.message);
    }
  }  
  return (
    <Box sx={{ maxWidth: 400, margin: "50px auto", display: "flex", flexDirection: "column", gap: 2 }}>
      <Typography variant="h4" align="center">Signup</Typography>
      <TextField label="Name" fullWidth value={name} onChange={e=>setName(e.target.value)}/>
      <TextField label="Email" fullWidth value={email} onChange={e=>setEmail(e.target.value)}/>
      <TextField label="Password" type="password" fullWidth value={password} onChange={e=>setPassword(e.target.value)}/>

      {error && <Typography color="error">{error}</Typography>}
      
      <Button variant="contained" fullWidth onClick={handleSignup}>
        Signup
      </Button>
      <Typography align="center">
        Already have an account? <Link to="/">Login</Link>
      </Typography>
    </Box>
  );
}

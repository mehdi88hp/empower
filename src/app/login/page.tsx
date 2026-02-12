"use client";

import { Button, TextField, Box, Typography } from "@mui/material";
import { useAuth } from "@/contexts/AuthContext";

export default function LoginPage() {
  const { setUser } = useAuth();

  const login = () => {
    setUser({ id: 1, role: "admin" });
  };

  return (
    <Box sx={{ maxWidth: 400, mx: "auto", mt: 10 }}>
      <Typography variant="h5">Login</Typography>
      <TextField fullWidth label="Email" margin="normal" />
      <TextField fullWidth label="Password" type="password" margin="normal" />
      <Button fullWidth variant="contained" onClick={login}>
        Login
      </Button>
    </Box>
  );
}

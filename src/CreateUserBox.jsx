import { useState } from "react";
import {
  TextField,
  Button,
  Box,
  Paper,
  Typography,
  MenuItem,
  InputAdornment,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import { motion } from "framer-motion";

export default function CreateUserBox() {
  const [username, setUsername] = useState("");
  const [role, setRole] = useState("");

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      sx={{
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        pt: 6,
        backgroundColor: "#f5f5f5",
      }}
    >
      <Paper
        elevation={3}
        sx={{
          width: 360,
          p: 3,
          borderRadius: 2,
        }}
      >
        <Typography
          variant="h6"
          sx={{ mb: 3, fontWeight: "bold", textAlign: "center" }}
        >
          Welcome to Jayjay Lesson
        </Typography>

        <Typography sx={{ fontSize: 14, mb: 0.5 }}>Nama User</Typography>
        <TextField
          variant="standard"
          fullWidth
          placeholder="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <PersonIcon fontSize="small" />
              </InputAdornment>
            ),
          }}
          sx={{ mb: 3 }}
        />

        <TextField
          select
          fullWidth
          label="Pilih Jabatan"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          sx={{ mb: 0.5 }}
        >
          <MenuItem value="administrator">Administrator</MenuItem>
          <MenuItem value="manager">Manager</MenuItem>
          <MenuItem value="SPV">SPV</MenuItem>
          <MenuItem value="agen">Agen</MenuItem>
        </TextField>

        <Typography sx={{ fontSize: 12, color: "text.secondary", mb: 3 }}>
          Tolong pilih jabatan user
        </Typography>

        <Button
          variant="contained"
          fullWidth
          sx={{ fontWeight: "bold" }}
          onClick={() => alert(`Created user: ${username} (${role})`)}
        >
          BUAT USER BARU
        </Button>
      </Paper>
    </Box>
  );
}

import { Box, Typography, TextField, Button, Select, MenuItem } from "@mui/material";

export default function UploadPage() {
  return (
    <Box sx={{ padding: 3, maxWidth: 500, margin: "0 auto", display: "flex", flexDirection: "column", gap: 2 }}>
      <Typography variant="h4">Upload Video</Typography>
      <TextField label="Title" fullWidth />
      <TextField label="Description" fullWidth multiline rows={3} />
      <TextField label="Tags (comma-separated)" fullWidth />
      <Select defaultValue="Gaming">
        <MenuItem value="Gaming">Gaming</MenuItem>
        <MenuItem value="Education">Education</MenuItem>
        <MenuItem value="Art">Art</MenuItem>
      </Select>
      <Button variant="contained">Upload Video</Button>
    </Box>
  );
}

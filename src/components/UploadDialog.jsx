import {
  Dialog,
  DialogTitle,
  DialogContent,
  Tabs,
  Tab,
  Box,
  Typography,
  Paper,
  TextField,
  Select,
  MenuItem,
  Button,
  IconButton
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import CloseIcon from "@mui/icons-material/Close";
import { useState } from "react";

export default function UploadDialog({ open, onClose }) {
  const [tab, setTab] = useState(0); // 0 = select video, 1 = form
  const [file, setFile] = useState(null);
  const [title,setTitle] = useState("");
  const [previewUrl,setPreviewUrl] = useState(null);

  const handleFile = (e) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
      setTitle(selected.name.split(".")[0]);
      const url = URL.createObjectURL(selected);
      setPreviewUrl(url);
      setTab(1); // enable second tab
    }
  };

  const reset = () => {
    setFile(null);
    setTab(0);
    onClose();
  };

  return (
    <Dialog open={open} onClose={reset} fullWidth maxWidth="sm">
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >
        Upload Video
        <IconButton onClick={reset}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers>
        <Tabs value={tab} onChange={(e, v) => file && setTab(v)}>
          <Tab label="Select Video" />
          <Tab label="Details" disabled={!file} />
        </Tabs>

        {/* TAB 1 — Select video */}
        {tab === 0 && (
          <Box sx={{ textAlign: "center", py: 4 }}>
            <Paper
              sx={{
                border: "2px dashed grey",
                padding: 4,
                cursor: "pointer"
              }}
              onClick={() => document.getElementById("videoInput").click()}
            >
              <CloudUploadIcon sx={{ fontSize: 60 }} />
              <Typography variant="h6" sx={{ mt: 2 }}>
                Select video to upload
              </Typography>
            </Paper>

            <input
              id="videoInput"
              type="file"
              accept="video/*"
              style={{ display: "none" }}
              onChange={handleFile}
            />
          </Box>
        )}

        {/* TAB 2 — Form */}
        {tab === 1 && (
          <Box sx={{ mt: 3, display: "flex", flexDirection: "column", gap: 2}}>
            <Typography variant="subtitle1" color="text.secondary">
              Selected: {file?.name}
            </Typography>

            <TextField label="Title" fullWidth value={title} onChange={e=>setTitle(e.target.value)}/>
            <TextField label="Description" fullWidth multiline rows={3} />
          {/* RIGHT SIDE — video preview */}
            {previewUrl && (
              <video
                src={previewUrl}
                controls
                style={{ width: "100%", borderRadius: 8 }}
              />
            )}
            <Button variant="contained">Upload Video</Button>
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
}

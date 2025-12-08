import { Box, Typography, Grid, Button } from "@mui/material";
import { useState } from "react";
import VideoCardPlaceholder from "../components/VideoCardPlaceholder";
import UploadDialog from "../components/UploadDialog"; // import popup

export default function DashboardPage() {
  const [openUpload, setOpenUpload] = useState(false);

  return (
    <Box sx={{ padding: 3 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
        <Typography variant="h4">Your Videos</Typography>

        <Button variant="contained" onClick={() => setOpenUpload(true)}>
          Upload Video
        </Button>
      </Box>

      <Grid container spacing={2}>
        {Array.from({ length: 6 }).map((_, idx) => (
          <Grid item key={idx}>
            <VideoCardPlaceholder />
          </Grid>
        ))}
      </Grid>

      <UploadDialog open={openUpload} onClose={() => setOpenUpload(false)} />
    </Box>
  );
}

import { Box, Typography, Grid } from "@mui/material";
import VideoCardPlaceholder from "../components/VideoCardPlaceholder";

export default function DashboardPage() {
  return (
    <Box sx={{ padding: 3 }}>
      <Typography variant="h4" gutterBottom>Your Videos</Typography>
      <Grid container spacing={2}>
        {Array.from({ length: 6 }).map((_, idx) => (
          <Grid item key={idx}>
            <VideoCardPlaceholder />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

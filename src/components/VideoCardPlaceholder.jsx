import { Card, CardContent, Skeleton, Box } from "@mui/material";

export default function VideoCardPlaceholder() {
  return (
    <Card sx={{ margin: 2, width: 300 }}>
      <Skeleton variant="rectangular" height={180} />
      <CardContent>
        <Skeleton variant="text" />
        <Skeleton variant="text" width="60%" />
        <Skeleton variant="text" width="40%" />
      </CardContent>
    </Card>
  );
}

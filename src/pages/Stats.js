import { useParams, useNavigate } from "react-router-dom";
import { getUrl } from "../utils/urlService";
import { Card, CardContent, Button } from "@mui/material";

export default function Stats() {
  const { shortcode } = useParams();
  const navigate = useNavigate();
  const mapping = getUrl(shortcode);

  if (!mapping) {
    return <p>Shortcode not found.</p>;
  }

  return (
    <Card sx={{ maxWidth: 500, margin: "20px auto", padding: 2 }}>
      <CardContent>
        <h2>Analytics for {shortcode}</h2>
        <p>Original URL: {mapping.longUrl}</p>
        <p>Clicks: {mapping.clicks}</p>
        <p>Created At: {new Date(mapping.createdAt).toLocaleString()}</p>
        <p>Expires At: {new Date(mapping.expiresAt).toLocaleString()}</p>
        <Button variant="outlined" onClick={() => navigate("/")}>
          Back
        </Button>
      </CardContent>
    </Card>
  );
}
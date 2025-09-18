import { useState } from "react";
import { TextField, Button, Card, CardContent } from "@mui/material";
import { generateCode } from "../utils/generateCode";
import { saveUrlMapping, getAllUrls } from "../utils/urlService";
import { useLogger } from "../context/LoggerContext";

export default function Home() {
  const [longUrl, setLongUrl] = useState("");
  const [shortcode, setShortcode] = useState("");
  const [validity, setValidity] = useState(30);
  const [urls, setUrls] = useState(getAllUrls());
  const { logEvent } = useLogger();

  function handleSubmit() {
    if (!longUrl.startsWith("http")) {
      alert("Invalid URL");
      logEvent("INVALID_URL", { longUrl });
      return;
    }

    const code = shortcode || generateCode();
    const newMapping = {
      longUrl,
      shortcode: code,
      clicks: 0,
      createdAt: Date.now(),
      expiresAt: Date.now() + validity * 60 * 1000,
    };

    saveUrlMapping(newMapping);
    setUrls(getAllUrls());
    logEvent("URL_CREATED", newMapping);

    setLongUrl("");
    setShortcode("");
  }

  return (
    <Card sx={{ maxWidth: 500, margin: "20px auto", padding: 2 }}>
      <CardContent>
        <h2>URL Shortener</h2>
        <TextField
          fullWidth
          label="Enter Long URL"
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
          sx={{ marginBottom: 2 }}
        />
        <TextField
          fullWidth
          label="Custom Shortcode (optional)"
          value={shortcode}
          onChange={(e) => setShortcode(e.target.value)}
          sx={{ marginBottom: 2 }}
        />
        <TextField
          fullWidth
          type="number"
          label="Validity (minutes)"
          value={validity}
          onChange={(e) => setValidity(Number(e.target.value))}
          sx={{ marginBottom: 2 }}
        />
        <Button variant="contained" onClick={handleSubmit}>
          Shorten
        </Button>

        <h3>Generated URLs</h3>
        {urls.map((u) => (
          <p key={u.shortcode}>
            <a href={'/${u.shortcode}'}>
              {window.location.origin}/{u.shortcode}
            </a>{" "}
            | <a href={'/stats/${u.shortcode}'}>View Stats</a>
          </p>
        ))}
      </CardContent>
    </Card>
  );
}
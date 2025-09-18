import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { getUrl, updateUrl } from "../utils/urlService";
import { useLogger } from "../context/LoggerContext";

export default function Redirect() {
  const { shortcode } = useParams();
  const { logEvent } = useLogger();

  useEffect(() => {
    const mapping = getUrl(shortcode);

    if (!mapping) {
      alert("Shortcode not found");
      logEvent("SHORTCODE_NOT_FOUND", { shortcode });
      return;
    }

    if (Date.now() > mapping.expiresAt) {
      alert("This URL has expired");
      logEvent("URL_EXPIRED", { shortcode });
      return;
    }

    
    updateUrl(shortcode, { clicks: mapping.clicks + 1 });
    logEvent("URL_REDIRECTED", { shortcode, longUrl: mapping.longUrl });

   
    window.location.href = mapping.longUrl;
  }, [shortcode, logEvent]);

  return <p>Redirecting...</p>;
}
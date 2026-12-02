import { useEffect, useState } from "react";

// Turns a chosen photo file into a temporary URL that <img> can show.
// The cleanup frees the old URL whenever the photo changes.
export function usePhotoUrl(file) {
  const [url, setUrl] = useState(null);

  useEffect(() => {
    if (!file) {
      setUrl(null);
      return;
    }
    const newUrl = URL.createObjectURL(file);
    setUrl(newUrl);
    return () => URL.revokeObjectURL(newUrl);
  }, [file]);

  return url;
}

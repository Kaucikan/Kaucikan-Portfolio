
"use client";

import { useEffect } from "react";

export default function Chatbot() {
  useEffect(() => {
    const existingScript = document.querySelector(
      'script[data-chatbot-id="01a29824-b0b6-707a-a5c2-45eb3d3a7b0a"]'
    );

    if (existingScript) return;

    const script = document.createElement("script");

    script.src = "https://app.unifiedrag.com/widget.js?v=2.1";
    script.async = true;

    script.setAttribute(
      "data-chatbot-id",
      "01a29824-b0b6-707a-a5c2-45eb3d3a7b0a"
    );
    script.setAttribute(
      "data-api-url",
      "https://backend.unifiedrag.com/api"
    );
    script.setAttribute("data-color", "#000000");
    script.setAttribute("data-position", "bottom-right");
    script.setAttribute(
      "data-avatar-url",
      "https://backend.unifiedrag.com/api/default-chatbot-icon"
    );
    script.setAttribute("data-auto-open", "false");

    document.body.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return null;
}

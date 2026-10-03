import { useEffect, useState } from "react";
import { useLang } from "../i18n/LanguageContext.jsx";

// Full-screen overlay shown while a form is submitting. The backend can take
// up to ~50s to wake up from sleep (Render free tier cold start), so the
// message rotates every few seconds to reassure the patient nothing is stuck.
export default function Loader() {
  const { t } = useLang();
  const messages = t("loader.messages");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % messages.length);
    }, 3200);
    return () => clearInterval(id);
  }, [messages.length]);

  return (
    <div className="loader-overlay" role="status" aria-live="polite">
      <div className="loader-card">
        <div className="loader-ring">
          <div className="loader-ring-inner" />
        </div>
        <p className="loader-text" key={index}>
          {messages[index]}
        </p>
      </div>
    </div>
  );
}

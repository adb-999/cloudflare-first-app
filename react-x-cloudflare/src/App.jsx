
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadMessage() {
      try {
        const response = await fetch("/api/message");

        if (!response.ok) {
          throw new Error("Unable to load message");
        }

        const data = await response.json();

        setMessage(data.value);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadMessage();
  }, []);

  return (
    <div className="container">
      <h1>React + Cloudflare KV</h1>

      {loading && <p>Loading...</p>}

      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <div className="message">
          <h2>Message from KV:</h2>
          <p>{message}</p>
        </div>
      )}
    </div>
  );
}

export default App;

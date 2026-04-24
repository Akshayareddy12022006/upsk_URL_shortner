import { useState } from "react";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");

  const shorten = async () => {
    if (!url) {
      alert("Please enter a URL");
      return;
    }

    const res = await fetch("http://localhost:3000/shorten", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ url }),
    });

    const data = await res.json();
    setShortUrl(data.shortUrl);
  };

  // 🟢 Landing Page
  if (page === "home") {
    return (
      <div className="container">
        <h1>URL Shortener</h1>
        <p>Convert long links into short, easy-to-share URLs</p>

        <button onClick={() => setPage("shortener")}>
          Get Started
        </button>
      </div>
    );
  }

  // 🔵 Shortener Page
  return (
    <div className="container">
      <h2>Shorten Your Link</h2>

      <input
        type="text"
        placeholder="Paste your long URL here..."
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <button onClick={shorten}>Shorten Link</button>

      {shortUrl && (
        <div className="result">
          <a href={shortUrl} target="_blank" rel="noreferrer">
            {shortUrl}
          </a>
        </div>
      )}

      <br />

      <button className="back" onClick={() => setPage("home")}>
        ⬅ Back
      </button>
    </div>
  );
}

export default App;
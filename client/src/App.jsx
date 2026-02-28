import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  const validateUrl = (input) => {
    try {
      new URL(input);
      return true;
    } catch {
      return false;
    }
  };

  const formatUrl = (input) => {
    if (!input.startsWith("http")) {
      return "https://" + input;
    }
    return input;
  };

  const analyzeUrl = async () => {
    if (!url) return alert("Please enter a URL");

    const formattedUrl = formatUrl(url);

    if (!validateUrl(formattedUrl)) {
      return alert("Invalid URL format");
    }

    try {
      setLoading(true);
      const response = await axios.post("http://localhost:5000/analyze", {
        url: formattedUrl,
      });

      setResult(response.data);

      setHistory((prev) => [
        { url: formattedUrl, score: response.data.riskScore },
        ...prev,
      ]);
    } catch (error) {
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>ScamShield 🔒</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter URL here..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <button onClick={analyzeUrl}>Analyze</button>
      </div>

      {loading && <div className="spinner"></div>}

      {result && (
        <div
          className={`result-card ${
            result.riskScore > 50 ? "danger" : "safe"
          }`}
        >
          <h3>Risk Score: {result.riskScore}</h3>
          <p>{result.message}</p>
        </div>
      )}

      {history.length > 0 && (
        <div className="history">
          <h3>Scan History</h3>
          {history.map((item, index) => (
            <div key={index} className="history-item">
              {item.url} — {item.score}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
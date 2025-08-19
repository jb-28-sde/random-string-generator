import React, { useState, useCallback, useEffect } from "react";
import "./App.css";

function App() {
  const [randomString, setRandomString] = useState("");
  const [length, setLength] = useState(8);
  const [auto, setAuto] = useState(false);

  const generateString = useCallback(() => {
    const characters =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let result = "";
    for (let i = 0; i < length; i++) {
      result += characters[Math.floor(Math.random() * characters.length)];
    }
    setRandomString(result);
  }, [length]);

  useEffect(() => {
    let id;
    if (auto) {
      id = setInterval(generateString, 2000);
    }
    return () => clearInterval(id);
  }, [auto, generateString]);

  return (
    <div className="app_bg">
      <div className="card">
        <h1>Random String Generator</h1>

        <div className="field">
          <label>String Length:</label>
          <input
            type="number"
            value={length}
            min={1}
            onChange={(e) => setLength(Number(e.target.value))}
          />
        </div>

        <button className="btn" onClick={generateString}>
          Generate
        </button>

        <div className="result">{randomString || "Click Generate"}</div>

        <div className="auto_box">
          <input
            type="checkbox"
            checked={auto}
            onChange={() => setAuto(!auto)}
          />
          <span>Auto Generate every 2s</span>
        </div>
      </div>
    </div>
  );
}

export default App;

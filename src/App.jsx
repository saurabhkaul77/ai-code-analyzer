
import { useState, useEffect } from 'react';
import "prismjs/themes/prism-tomorrow.css";
import Editor from "react-simple-code-editor";
import prism from "prismjs";
import Markdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import axios from 'axios';
import './App.css';

function App() {
  
  const API_BASE = import.meta.env.VITE_API_URL;

  const [code, setCode] = useState(``);
  const [review, setReview] = useState(``);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    prism.highlightAll();
  }, []);

  async function reviewCode() {
    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE}/ai/get-review`, { code });
      setReview(response.data);
    } catch (err) {
      setReview("❌ Please enter your code !");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <main>
        <div className="left">
          <div className="code-wrapper">
            <Editor
              value={code}
              onValueChange={code => setCode(code)}
              highlight={code => prism.highlight(code, prism.languages.javascript, "javascript")}
              padding={10}
              placeholder='Enter your code here!...'
              style={{
                fontFamily: '"Fira code", "Fira Mono", monospace',
                fontSize: 26,
                minHeight: "100%",
              }}
            />
          </div>
          <div
            onClick={!loading ? reviewCode : undefined}
            className={`review ${loading ? "loading" : ""}`}
          >
            {loading ? (
              <>
                <span className="spinner"></span> Reviewing...
              </>
            ) : (
              "Review"
            )}
          </div>
        </div>
        <div className="right">
          <Markdown
            rehypePlugins={[rehypeHighlight]}
            components={{
              h2: ({ node, ...props }) => (
                <h2 style={{ fontSize: "1.8rem", color: "#ffffff", fontWeight: "bold" }} {...props} />
              ),
              h3: ({ node, ...props }) => (
                <h3 style={{ fontSize: "1.4rem", color: "#4dabf7", fontWeight: "600" }} {...props} />
              ),
              h4: ({ node, ...props }) => (
                <h4 style={{ fontSize: "1.2rem", color: "#51cf66", fontWeight: "600" }} {...props} />
              ),
            }}
          >
            {loading ? "⏳ Reviewing your code..." : (review || "Result will display here.")}
          </Markdown>

        </div>

      </main>
    </>
  );
}

export default App;

import { useState } from "react"
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter"
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism"

import "./CodeBlock.css"

export default function CodeBlock({ language, children }) {
  const [copied, setCopied] = useState(false);

  
  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(children);

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error("Copy failed:", error);
    }
  };

  return (
    <div className="code-block">
      <div className="code-header">
        <span>{language}</span>

        <button onClick={copyCode}>
          {copied ? "✅ Copied" : "📋 Copy"}
        </button>
      </div>

      <SyntaxHighlighter
        language={language}
        style={oneDark}
        customStyle={{
        margin:0,
        background:"transparent"
    }}
      >
        {String(children).replace(/\n$/, "")}
      </SyntaxHighlighter>
    </div>
  );
}
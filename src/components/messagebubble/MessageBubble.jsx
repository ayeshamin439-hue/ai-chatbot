import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import CodeBlock from "../codeblock/Codeblock";
import "./MessageBubble.css"

export default function MessageBubble({ message }) {
  return (
    <div
      className={
        message.role === "user"
          ? "message user-message"
          : "message bot-message"
      }
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code({ inline, className, children }) {
            const match = /language-(\w+)/.exec(className || "");

            if (!inline && match) {
              return (
                <CodeBlock language={match[1]}>
                  {String(children).replace(/\n$/, "")}
                </CodeBlock>
              );
            }

            return (
              <code className={className}>
                {children}
              </code>
            );
          },
        }}
      >
        {message.content}
      </ReactMarkdown>


      <span className="message-time">
        {
          message.createdAt && new Date(message.createdAt).toLocaleTimeString([],{hour:"2-digit" , minute:"2-digit"})
        }
      </span>
    </div>
  );
}
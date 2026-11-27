import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  LexRuntimeV2Client,
  RecognizeTextCommand,
} from "@aws-sdk/client-lex-runtime-v2";
import { fromCognitoIdentityPool } from "@aws-sdk/credential-providers";
import "./LexChat.css";

const config = {
  region: import.meta.env.REACT_APP_AWS_REGION,
  identityPoolId: import.meta.env.REACT_APP_COGNITO_IDENTITY_POOL_ID,
  botId: import.meta.env.REACT_APP_LEX_BOT_ID,
  botAliasId: import.meta.env.REACT_APP_LEX_BOT_ALIAS_ID,
  localeId: import.meta.env.REACT_APP_LEX_LOCALE_ID || "en_US",
};

const WELCOME_MESSAGE = {
  role: "bot",
  text: "Hi! I'm Kyle's AI assistant. Jules Verne.",
};

export default function LexChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);
  const sessionId = useRef(
    typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID()
      : `session-${Date.now()}-${Math.random().toString(36).slice(2)}`
  ).current;

  const configured = Boolean(
    config.region && config.identityPoolId && config.botId && config.botAliasId
  );

  const client = useMemo(() => {
    if (!configured) return null;
    return new LexRuntimeV2Client({
      region: config.region,
      credentials: fromCognitoIdentityPool({
        clientConfig: { region: config.region },
        identityPoolId: config.identityPoolId,
      }),
    });
  }, [configured]);

  useEffect(() => {
    if (open && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open]);

  const sendMessage = useCallback(
    async (text) => {
      if (!text.trim() || sending || !client) return;
      setMessages((prev) => [...prev, { role: "user", text }]);
      setInput("");
      setSending(true);
      setError(null);
      try {
        const resp = await client.send(
          new RecognizeTextCommand({
            botId: config.botId,
            botAliasId: config.botAliasId,
            localeId: config.localeId,
            sessionId,
            text,
          })
        );
        const botMessages = (resp.messages || []).map((m) => ({
          role: "bot",
          text: m.content || "",
        }));
        if (botMessages.length === 0) {
          botMessages.push({ role: "bot", text: "(no response)" });
        }
        setMessages((prev) => [...prev, ...botMessages]);
      } catch (e) {
        console.error("Lex error", e);
        setError(e.message || "Unable to reach assistant");
      } finally {
        setSending(false);
      }
    },
    [client, sending, sessionId]
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  if (!configured) {
    if (typeof window !== "undefined") {
      console.warn(
        "[LexChat] Skipping render — REACT_APP_COGNITO_IDENTITY_POOL_ID / LEX_BOT_ID not set."
      );
    }
    return null;
  }

  return (
    <>
      <button
        type="button"
        className={`lex-chat-toggle ${open ? "is-open" : ""}`}
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat" : "Open chat with Kyle's AI"}
      >
        {open ? (
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path
              fill="currentColor"
              d="M18.3 5.71a1 1 0 0 0-1.41 0L12 10.59 7.11 5.7A1 1 0 0 0 5.7 7.11L10.59 12l-4.9 4.89a1 1 0 1 0 1.41 1.42L12 13.41l4.89 4.9a1 1 0 0 0 1.42-1.41L13.41 12l4.9-4.89a1 1 0 0 0-.01-1.4z"
            />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path
              fill="currentColor"
              d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zm0 14H5.17L4 17.17V4h16v12z"
            />
          </svg>
        )}
      </button>

      {open && (
        <div
          className="lex-chat-panel"
          role="dialog"
          aria-label="Chat with Kyle's AI assistant"
        >
          <div className="lex-chat-header">
            <div>
              <strong>Ask Kyle&apos;s A.I. Assistant</strong>
              <div className="lex-chat-sub">Powered by Amazon Lex V2</div>
            </div>
          </div>

          <div className="lex-chat-body">
            {messages.map((m, i) => (
              <div key={`${m.role}-${i}`} className={`lex-msg lex-msg-${m.role}`}>
                <div className="lex-bubble">{m.text}</div>
              </div>
            ))}
            {sending && (
              <div className="lex-msg lex-msg-bot">
                <div className="lex-bubble lex-typing" aria-label="Assistant is typing">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}
            {error && (
              <div className="lex-msg lex-msg-error">
                <div className="lex-bubble">{error}</div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form className="lex-chat-input" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Type a message…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={sending}
              autoFocus
              aria-label="Message"
            />
            <button type="submit" disabled={sending || !input.trim()}>
              Send
            </button>
          </form>
        </div>
      )}
    </>
  );
}

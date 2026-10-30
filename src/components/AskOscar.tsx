"use client";

import { useEffect, useRef, useState } from "react";
import { Alert, Button, Card, Chip, Input } from "@stylhero/ui";
import { RichText } from "@/components/RichText";

type Message = { role: "user" | "assistant"; content: string };

const MAX_CHARS = 500;
const suggestions = [
  "What's his experience with React?",
  "Has he worked on e-commerce?",
  "Is he TN-eligible?",
  "What AI products has he built?",
];

export function AskOscar({ email }: { email: string }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/api/chat")
      .then((res) => res.json())
      .then((status: { enabled: boolean }) => setEnabled(status.enabled))
      .catch(() => {});
  }, []);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages]);

  if (!enabled) {
    return (
      <Alert tone="info" title="The AI assistant is offline right now.">
        Have a question? Email me at{" "}
        <a href={`mailto:${email}`} className="sh-link">
          {email}
        </a>{" "}
        or check out my résumé below.
      </Alert>
    );
  }

  async function send(text: string) {
    const question = text.trim();
    if (!question || loading) return;

    const history: Message[] = [...messages, { role: "user", content: question }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setLoading(true);

    const setAnswer = (content: string) =>
      setMessages((prev) => [...prev.slice(0, -1), { role: "assistant", content }]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      if (res.status === 503) {
        setEnabled(false);
        return;
      }
      if (!res.ok || !res.body) {
        setAnswer(await res.text());
        return;
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let answer = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        setAnswer(answer);
      }
    } catch {
      setAnswer("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card variant="outlined">
      {messages.length === 0 ? (
        <div>
          <p className="text-sm">
            Ask an AI assistant about my experience, skills and projects. It only answers questions about my
            professional background.
          </p>
          <ul className="ask-suggestions mt-4 flex flex-wrap gap-2">
            {suggestions.map((s) => (
              <li key={s}>
                <Chip onClick={() => send(s)}>{s}</Chip>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div ref={listRef} className="max-h-96 space-y-4 overflow-y-auto pr-1" aria-live="polite">
          {messages.map((m, i) => (
            <div key={i} className={m.role === "user" ? "flex justify-end" : ""}>
              <p
                className={`whitespace-pre-wrap text-sm leading-relaxed ${
                  m.role === "user"
                    ? "max-w-[85%] rounded-lg rounded-br-sm bg-primary-soft px-3.5 py-2 text-ink"
                    : "text-ink-muted"
                }`}
              >
                {!m.content ? (
                  <span className="inline-flex items-center gap-2 text-ink-muted">
                    <span className="sh-spinner sh-spinner--sm" aria-hidden="true" />
                    Thinking…
                  </span>
                ) : m.role === "assistant" ? (
                  <RichText text={m.content} />
                ) : (
                  m.content
                )}
              </p>
            </div>
          ))}
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="mt-2 flex items-end gap-2"
      >
        <Input
          id="ask-input"
          aria-label="Ask about Oscar"
          className="min-w-0 flex-1"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={MAX_CHARS}
          placeholder="Ask a question…"
          autoComplete="off"
        />
        <Button type="submit" loading={loading} disabled={!input.trim()}>
          Ask
        </Button>
      </form>
      <p className="text-xs">AI answers can be imperfect. My résumé has the definitive details.</p>
    </Card>
  );
}

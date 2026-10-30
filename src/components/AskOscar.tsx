"use client";

import { useEffect, useRef, useState } from "react";
import { Alert, Box, Button, Card, Chip, Input, Link, Spinner, Stack, Text } from "@stylhero/ui";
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
        <Link href={`mailto:${email}`}>{email}</Link>{" "}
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
          <Text variant="small" tone="muted">
            Ask an AI assistant about my experience, skills and projects. It only answers questions about my
            professional background.
          </Text>
          <Stack as="ul" direction="row" wrap gap={2} className="ask-suggestions mt-4">
            {suggestions.map((s) => (
              <li key={s}>
                <Chip onClick={() => send(s)}>{s}</Chip>
              </li>
            ))}
          </Stack>
        </div>
      ) : (
        <div ref={listRef} className="max-h-96 space-y-4 overflow-y-auto pr-1" aria-live="polite">
          {messages.map((m, i) =>
            m.role === "user" ? (
              <div key={i} className="flex justify-end">
                <Box bg="primary-soft" radius="lg" px={3} py={2} className="max-w-[85%]">
                  <Text variant="small" className="whitespace-pre-wrap">
                    {m.content}
                  </Text>
                </Box>
              </div>
            ) : !m.content ? (
              <Stack key={i} direction="row" align="center" gap={2}>
                <Spinner size="sm" label="Thinking" />
                <Text variant="small" tone="muted">
                  Thinking…
                </Text>
              </Stack>
            ) : (
              <Text key={i} variant="small" tone="muted" className="whitespace-pre-wrap">
                <RichText text={m.content} />
              </Text>
            ),
          )}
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
      <Text variant="small" tone="muted">
        AI answers can be imperfect. My résumé has the definitive details.
      </Text>
    </Card>
  );
}

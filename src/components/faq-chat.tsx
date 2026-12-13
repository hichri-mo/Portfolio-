"use client";

import faqEn from "@/../content/faq.en.json";
import faqFr from "@/../content/faq.fr.json";
import { useMounted } from "@/hooks/use-mounted";
import { cn } from "@/lib/utils";
import Fuse from "fuse.js";
import { MessageCircleIcon, RotateCcwIcon, SendIcon, XIcon } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";

type FaqItem = {
  id: string;
  question: string;
  keywords: string[];
  answer: string;
  suggested: boolean;
};

/**
 * Bot messages are either an AI reply (text) or a local FAQ answer (faqId,
 * re-rendered in the active locale). "__fallback" when nothing matched.
 */
type Message =
  | { role: "user"; text: string }
  | { role: "bot"; text: string }
  | { role: "bot"; faqId: string };

const FAQ: Record<string, FaqItem[]> = { en: faqEn, fr: faqFr };
const FALLBACK = "__fallback";
const STORAGE_OPEN = "faq-chat-open";
const STORAGE_HISTORY = "faq-chat-history";

function normalize(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s-]/g, " ");
}

/** Keyword hits first (precise), then fuzzy search on questions/keywords. */
function findAnswer(query: string, items: FaqItem[], fuse: Fuse<FaqItem>) {
  const q = ` ${normalize(query)} `;
  let best: { id: string; hits: number } | null = null;
  for (const item of items) {
    const hits = item.keywords.filter((k) => q.includes(` ${normalize(k).trim()} `)).length;
    if (hits > 0 && (!best || hits > best.hits)) best = { id: item.id, hits };
  }
  if (best) return best.id;
  const [top] = fuse.search(query);
  return top && (top.score ?? 1) < 0.45 ? top.item.id : FALLBACK;
}

function readSession<T>(key: string, fallback: T): T {
  try {
    const raw = sessionStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function FaqChat() {
  // Rendered only on the client: the state comes from sessionStorage
  const mounted = useMounted();
  return mounted ? <FaqChatInner /> : null;
}

function FaqChatInner() {
  const locale = useLocale();
  const tr = useTranslations("chat");
  const reduceMotion = useReducedMotion();
  const titleId = useId();

  const items = FAQ[locale] ?? FAQ.en;
  const byId = useMemo(() => new Map(items.map((i) => [i.id, i])), [items]);
  const fuse = useMemo(
    () =>
      new Fuse(items, {
        includeScore: true,
        ignoreLocation: true,
        threshold: 0.45,
        keys: [
          { name: "question", weight: 0.6 },
          { name: "keywords", weight: 0.4 },
        ],
      }),
    [items]
  );

  const [open, setOpen] = useState<boolean>(() => readSession(STORAGE_OPEN, false));
  const [messages, setMessages] = useState<Message[]>(() =>
    readSession<Message[]>(STORAGE_HISTORY, [])
  );
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [busy, setBusy] = useState(false);

  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  // After closing, focus returns to the launcher once it has re-mounted
  const returnFocus = useRef(false);
  const launcherRef = useCallback((el: HTMLButtonElement | null) => {
    if (el && returnFocus.current) {
      returnFocus.current = false;
      el.focus();
    }
  }, []);
  const listRef = useRef<HTMLDivElement>(null);

  // Persist state for the browser session
  useEffect(() => {
    sessionStorage.setItem(STORAGE_OPEN, JSON.stringify(open));
  }, [open]);
  useEffect(() => {
    sessionStorage.setItem(STORAGE_HISTORY, JSON.stringify(messages));
  }, [messages]);

  // Keep the latest message in view
  useEffect(() => {
    listRef.current?.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [messages, typing, reduceMotion]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const close = useCallback(() => {
    returnFocus.current = true;
    setOpen(false);
  }, []);

  const botText = useCallback(
    (m: Message) =>
      "text" in m
        ? m.text
        : m.faqId === FALLBACK
          ? tr("fallback")
          : (byId.get(m.faqId)?.answer ?? tr("fallback")),
    [byId, tr]
  );

  /** Ask the AI (/api/chat, streamed); fall back to the local FAQ if it is unavailable. */
  const ask = useCallback(
    async (text: string) => {
      const question = text.trim();
      if (!question || busy) return;

      const history = [...messages, { role: "user", text: question } as Message]
        .slice(-10)
        .map((m) => ({
          role: m.role === "user" ? "user" : "assistant",
          content: m.role === "user" ? (m as { text: string }).text : botText(m),
        }));

      setMessages((m) => [...m, { role: "user", text: question }]);
      setInput("");
      setTyping(true);
      setBusy(true);

      let answered = false;
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ locale, messages: history }),
        });
        if (res.ok && res.body) {
          const reader = res.body.getReader();
          const decoder = new TextDecoder();
          let reply = "";
          for (;;) {
            const { done, value } = await reader.read();
            if (done) break;
            reply += decoder.decode(value, { stream: true });
            if (!reply) continue;
            if (!answered) {
              answered = true;
              setTyping(false);
              setMessages((m) => [...m, { role: "bot", text: reply }]);
            } else {
              const current = reply;
              setMessages((m) => [...m.slice(0, -1), { role: "bot", text: current }]);
            }
          }
        }
      } catch {
        // network error: use the local FAQ below
      }

      if (!answered) {
        const faqId = findAnswer(question, items, fuse);
        setMessages((m) => [...m, { role: "bot", faqId }]);
      }
      setTyping(false);
      setBusy(false);
    },
    [busy, messages, botText, locale, items, fuse]
  );

  // Esc closes; Tab stays inside the dialog
  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      close();
      return;
    }
    if (e.key !== "Tab" || !panelRef.current) return;
    const focusables = panelRef.current.querySelectorAll<HTMLElement>(
      'button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
    );
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const asked = new Set(messages.flatMap((m) => ("faqId" in m ? [m.faqId] : [])));
  for (const m of messages) {
    if (m.role === "user") {
      const match = items.find((i) => i.question === (m as { text: string }).text);
      if (match) asked.add(match.id);
    }
  }
  const suggestions = items.filter((i) => i.suggested && !asked.has(i.id)).slice(0, 4);
  const moreSuggestions =
    suggestions.length > 0 ? suggestions : items.filter((i) => !asked.has(i.id)).slice(0, 3);

  const panelMotion = reduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, y: 16, scale: 0.96, filter: "blur(6px)" },
        animate: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
        exit: { opacity: 0, y: 16, scale: 0.96, filter: "blur(6px)" },
      };

  return (
    <>
      <AnimatePresence>
        {!open && (
          <motion.button
            ref={launcherRef}
            key="launcher"
            type="button"
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={open}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            whileHover={reduceMotion ? undefined : { y: -2 }}
            className="fixed bottom-24 right-4 z-40 flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground shadow-lift cursor-pointer sm:bottom-6 sm:right-6"
          >
            <MessageCircleIcon className="size-4" aria-hidden />
            {tr("open")}
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            onKeyDown={onKeyDown}
            {...panelMotion}
            transition={{ duration: 0.22, ease: "easeOut" }}
            style={{ transformOrigin: "bottom right" }}
            className={cn(
              "fixed z-50 flex flex-col overflow-hidden border bg-card text-card-foreground shadow-lift",
              // Full-screen sheet on mobile, 330px card from sm up
              "inset-0 sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[500px] sm:max-h-[calc(100dvh-3rem)] sm:w-[330px] sm:rounded-2xl"
            )}
          >
            <header className="flex items-center gap-3 border-b px-4 py-3">
              <div className="flex size-9 flex-none items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                MH
              </div>
              <div className="min-w-0 flex-1">
                <h2 id={titleId} className="truncate text-sm font-semibold">
                  {tr("title")}
                </h2>
                <p className="truncate text-xs text-muted-foreground">{tr("subtitle")}</p>
              </div>
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => setMessages([])}
                  aria-label={tr("reset")}
                  title={tr("reset")}
                  className="flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
                >
                  <RotateCcwIcon className="size-4" aria-hidden />
                </button>
              )}
              <button
                type="button"
                onClick={close}
                aria-label={tr("close")}
                className="flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
              >
                <XIcon className="size-4" aria-hidden />
              </button>
            </header>

            <div
              ref={listRef}
              role="log"
              aria-live="polite"
              className="flex flex-1 flex-col gap-3 overflow-y-auto px-4 py-4"
            >
              <Bubble role="bot" label={tr("bot")}>
                {tr("greeting")}
              </Bubble>
              {messages.map((m, i) =>
                m.role === "user" ? (
                  <Bubble key={i} role="user" label={tr("you")}>
                    {m.text}
                  </Bubble>
                ) : (
                  <Bubble key={i} role="bot" label={tr("bot")}>
                    {"faqId" in m && m.faqId === FALLBACK ? (
                      <>
                        {tr("fallback")}{" "}
                        <a
                          href="#contact"
                          onClick={close}
                          className="font-medium text-link underline-offset-4 hover:underline"
                        >
                          → Contact
                        </a>
                      </>
                    ) : (
                      <span className="whitespace-pre-wrap">{botText(m)}</span>
                    )}
                  </Bubble>
                )
              )}
              {typing && (
                <div className="flex gap-1 self-start rounded-2xl rounded-bl-sm bg-muted px-3 py-3" aria-hidden>
                  {[0, 1, 2].map((d) => (
                    <motion.span
                      key={d}
                      className="size-1.5 rounded-full bg-muted-foreground"
                      animate={reduceMotion ? undefined : { opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }}
                    />
                  ))}
                </div>
              )}
            </div>

            {moreSuggestions.length > 0 && (
              <div className="border-t px-4 py-2.5">
                <p className="mb-1.5 text-[11px] font-medium text-muted-foreground">
                  {tr("suggestions")}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {moreSuggestions.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => ask(s.question)}
                      disabled={busy}
                      className="rounded-full border bg-background px-2.5 py-1 text-xs transition-colors hover:bg-muted cursor-pointer"
                    >
                      {s.question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
              }}
              className="flex items-center gap-2 border-t p-3"
            >
              <label htmlFor={`${titleId}-input`} className="sr-only">
                {tr("placeholder")}
              </label>
              <input
                ref={inputRef}
                id={`${titleId}-input`}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={tr("placeholder")}
                autoComplete="off"
                maxLength={200}
                className="h-9 min-w-0 flex-1 rounded-full border bg-background px-3.5 text-sm placeholder:text-muted-foreground"
              />
              <button
                type="submit"
                disabled={!input.trim() || busy}
                aria-label={tr("send")}
                className="flex size-9 flex-none items-center justify-center rounded-full bg-primary text-primary-foreground transition-opacity disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <SendIcon className="size-4" aria-hidden />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Bubble({
  role,
  label,
  children,
}: {
  role: "user" | "bot";
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed",
        role === "user"
          ? "self-end rounded-br-sm bg-primary text-primary-foreground"
          : "self-start rounded-bl-sm bg-muted text-foreground"
      )}
    >
      <span className="sr-only">{label}: </span>
      {children}
    </div>
  );
}

import { useEffect, useRef, useState } from "react";
import "./TalkPage.css";

// Simple front-end password gate for the "Building software with AI agents" talk.
// Not meant for sensitive content: the password lives in VITE_TALK_PASSWORD (.env)
// and ends up in the built JS, so it only keeps casual visitors out.
const PASSWORD = import.meta.env.VITE_TALK_PASSWORD;
const STORAGE_KEY = "talk-ai-agents-unlocked";

function readUnlocked() {
    try {
        return sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
        return false;
    }
}

export default function TalkPage() {
    const [unlocked, setUnlocked] = useState(readUnlocked);
    const [value, setValue] = useState("");
    const [error, setError] = useState("");
    const [html, setHtml] = useState("");
    const frameRef = useRef(null);

    useEffect(() => {
        document.title = "Building software with AI agents · Ezequiel Gonzalez";
        const robots = document.createElement("meta");
        robots.name = "robots";
        robots.content = "noindex, nofollow";
        document.head.appendChild(robots);
        return () => robots.remove();
    }, []);

    // The slides are only downloaded after the password is accepted.
    useEffect(() => {
        if (!unlocked || html) return;
        import("../talks/ai-agents.html?raw").then((mod) => setHtml(mod.default));
    }, [unlocked, html]);

    function handleSubmit(event) {
        event.preventDefault();
        if (PASSWORD && value === PASSWORD) {
            try {
                sessionStorage.setItem(STORAGE_KEY, "1");
            } catch {
                /* storage unavailable: unlock for this view only */
            }
            setError("");
            setUnlocked(true);
        } else {
            setError("That password is not right. Please try again.");
        }
    }

    if (unlocked) {
        return html ? (
            <iframe
                ref={frameRef}
                className="talk-frame"
                title="Building software with AI agents"
                srcDoc={html}
                allow="fullscreen"
                allowFullScreen
                onLoad={() => frameRef.current?.focus()}
            />
        ) : (
            <div className="talk-loading">Loading presentation…</div>
        );
    }

    return (
        <div className="talk-gate">
            <main className="talk-card">
                <div className="talk-brand">
                    Ezequiel Gonzalez<i>.</i>
                </div>
                <div className="talk-eyebrow">Private talk</div>
                <h1>
                    Building software with AI agents<span>.</span>
                </h1>
                <p className="talk-sub">
                    This presentation is shared by invitation. Enter the password you received to open it.
                </p>
                <form onSubmit={handleSubmit}>
                    <label htmlFor="talk-password">Password</label>
                    <input
                        id="talk-password"
                        type="password"
                        autoComplete="current-password"
                        autoFocus
                        required
                        value={value}
                        onChange={(e) => setValue(e.target.value)}
                        aria-invalid={error ? "true" : undefined}
                        aria-describedby={error ? "talk-error" : undefined}
                    />
                    {error && (
                        <p className="talk-error" id="talk-error" role="alert">
                            {error}
                        </p>
                    )}
                    <button type="submit">Open presentation</button>
                </form>
                <a className="talk-back" href="/">
                    &larr; pilagonzalez.com
                </a>
            </main>
        </div>
    );
}

// Password gate for the private talk at /talks/ai-agents.
//
// Runs on Netlify's edge before the static files are served, so the slides
// are never sent to someone without the password.
//
// The password is NOT stored in this (public) repo. Set it in Netlify:
//   Site configuration > Environment variables > TALK_PASSWORD
// If the variable is missing, the route stays locked.

const BASE_PATH = "/talks/ai-agents";
const COOKIE_NAME = "talk_ai_agents";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

const encoder = new TextEncoder();

function readPassword() {
  try {
    return globalThis.Netlify?.env?.get("TALK_PASSWORD") ?? Deno.env.get("TALK_PASSWORD") ?? "";
  } catch {
    return "";
  }
}

async function tokenFor(password) {
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(`talk-ai-agents|v1|${password}`));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function readCookie(request, name) {
  const header = request.headers.get("cookie") || "";
  for (const part of header.split(/;\s*/)) {
    const eq = part.indexOf("=");
    if (eq > 0 && part.slice(0, eq) === name) return decodeURIComponent(part.slice(eq + 1));
  }
  return null;
}

function loginPage({ error = "", status = 401 } = {}) {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex, nofollow">
<title>Private talk · Ezequiel Gonzalez</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400&family=Inter:wght@400;500&family=JetBrains+Mono:wght@400&display=swap" rel="stylesheet">
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{height:100%}
  body{background:#0a0a0b;color:#fff3ee;font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;display:flex;align-items:center;justify-content:center;padding:24px;
    background-image:linear-gradient(rgba(255,255,255,.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.025) 1px,transparent 1px);background-size:64px 64px}
  .card{width:100%;max-width:440px}
  .brand{font-family:"JetBrains Mono",ui-monospace,monospace;font-size:13px;color:#d1d1d3;margin-bottom:56px}
  .brand i,.m{color:#4ce0c0;font-style:normal}
  .eyebrow{font-family:"JetBrains Mono",ui-monospace,monospace;font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:#4ce0c0;display:flex;align-items:center;gap:12px;margin-bottom:18px}
  .eyebrow::before{content:"";width:28px;height:1px;background:#4ce0c0}
  h1{font-family:Fraunces,Georgia,serif;font-weight:400;font-size:40px;line-height:1.1;letter-spacing:-.01em}
  p.sub{color:#9a9aa3;font-size:16px;line-height:1.55;margin:16px 0 32px}
  label{display:block;font-family:"JetBrains Mono",ui-monospace,monospace;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#9a9aa3;margin-bottom:10px}
  input{width:100%;height:52px;border-radius:14px;border:1px solid #2e2e33;background:#111113;color:#fff3ee;font-size:16px;padding:0 18px;outline:none;transition:border-color .2s}
  input:focus{border-color:#4ce0c0}
  button{margin-top:16px;width:100%;height:52px;border:0;border-radius:999px;background:#3ba891;color:#0a0a0b;font-family:"JetBrains Mono",ui-monospace,monospace;font-size:14px;letter-spacing:.04em;cursor:pointer;transition:background .2s}
  button:hover{background:#4ce0c0}
  button:focus-visible,input:focus-visible{outline:2px solid #4ce0c0;outline-offset:2px}
  .error{margin-top:14px;color:#f2a3a5;font-size:14px}
  .back{display:inline-block;margin-top:40px;font-family:"JetBrains Mono",ui-monospace,monospace;font-size:12px;color:#5f5f67;text-decoration:none}
  .back:hover{color:#d1d1d3}
</style>
</head>
<body>
  <main class="card">
    <div class="brand">Ezequiel Gonzalez<i>.</i></div>
    <div class="eyebrow">Private talk</div>
    <h1>Building software with AI agents<span class="m">.</span></h1>
    <p class="sub">This presentation is shared by invitation. Enter the password you received to open it.</p>
    <form method="POST" action="${BASE_PATH}/">
      <label for="password">Password</label>
      <input id="password" name="password" type="password" autocomplete="current-password" required autofocus${error ? ' aria-invalid="true" aria-describedby="err"' : ""}>
      ${error ? `<p class="error" id="err" role="alert">${error}</p>` : ""}
      <button type="submit">Open presentation</button>
    </form>
    <a class="back" href="/">&larr; pilagonzalez.com</a>
  </main>
</body>
</html>`;
  return new Response(html, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

export default async (request, context) => {
  const password = readPassword();
  if (!password) {
    return loginPage({ error: "This talk is not available right now.", status: 503 });
  }
  const expected = await tokenFor(password);

  if (request.method === "POST") {
    let given = "";
    try {
      const form = await request.formData();
      given = String(form.get("password") ?? "");
    } catch {
      given = "";
    }
    if (given && safeEqual(await tokenFor(given), expected)) {
      return new Response(null, {
        status: 303,
        headers: {
          Location: `${BASE_PATH}/`,
          "Set-Cookie": `${COOKIE_NAME}=${expected}; Path=${BASE_PATH}; Max-Age=${COOKIE_MAX_AGE}; HttpOnly; Secure; SameSite=Lax`,
          "Cache-Control": "no-store",
        },
      });
    }
    return loginPage({ error: "That password is not right. Please try again." });
  }

  if (safeEqual(readCookie(request, COOKIE_NAME), expected)) {
    const response = await context.next();
    const headers = new Headers(response.headers);
    headers.set("Cache-Control", "private, no-store");
    headers.set("X-Robots-Tag", "noindex, nofollow");
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
  }

  return loginPage();
};

export const config = {
  path: [BASE_PATH, `${BASE_PATH}/*`],
};

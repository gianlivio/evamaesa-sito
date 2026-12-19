import { NextResponse } from "next/server";

/*
 * Sito chiuso: a ogni indirizzo (pagine, stanza, immagini, PDF) risponde solo
 * il messaggio "sito in costruzione", con stato 503 e fuori dai motori di ricerca.
 * Per riaprire il sito: su Vercel la variabile d'ambiente SITO_APERTO=1, poi un nuovo deploy.
 */

const PAGINA = `<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Eva Maesa · Sito in costruzione</title>
<style>
  html, body { height: 100%; margin: 0; }
  body {
    display: grid; place-items: center; padding: 1.5rem; box-sizing: border-box;
    background: #f6f4fb; color: #1e2240;
    font-family: Georgia, "Times New Roman", serif; text-align: center;
  }
  h1 { font-weight: 400; font-size: clamp(2rem, 7vw, 3.5rem); margin: 0 0 0.75rem; }
  h1 span { color: #e0412f; }
  p { margin: 0.25rem 0; font-family: system-ui, sans-serif; font-size: 1rem; color: #4a4d6b; }
</style>
</head>
<body>
<main>
  <h1>Eva Maesa<span>.</span></h1>
  <p>Sito in costruzione.</p>
  <p lang="en">Website under construction.</p>
  <p lang="fr">Site en construction.</p>
</main>
</body>
</html>`;

export function proxy() {
  if (process.env.SITO_APERTO === "1") return NextResponse.next();
  return new NextResponse(PAGINA, {
    status: 503,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
      "retry-after": "86400",
      "x-robots-tag": "noindex, nofollow",
    },
  });
}

FOTO GALERIE AI – Roman F. Apps

1️⃣ Instalace:
   npm install

2️⃣ Spuštění serveru:
   node server.js

3️⃣ Otevři v prohlížeči:
   http://localhost:3000

4️⃣ Vlož do .env:
   GOOGLE_CLIENT_ID=xxx
   GOOGLE_CLIENT_SECRET=xxx
   OPENAI_API_KEY=sk-xxx
   REDIRECT_URI=http://localhost:3000/oauth2callback

🔒 Locked Folder / Skryté fotky:
   Google Photos API je neumožňuje načíst (z důvodu ochrany soukromí).
   iCloud Photos API není veřejně přístupné přes web.

🧠 AI Analýza:
   Každá fotka je odeslána na OpenAI Vision model (gpt-4o-mini),
   který vrací krátký popis obsahu fotografie.

// server.js
import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(express.json());
const PORT = process.env.PORT || 3000;

// ==== Google OAuth (simplified redirect) ====
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
const REDIRECT_URI = process.env.REDIRECT_URI || "http://localhost:3000/oauth2callback";

// 1. Přihlášení
app.get("/google-login", (req,res)=>{
  const url=`https://accounts.google.com/o/oauth2/v2/auth?client_id=${GOOGLE_CLIENT_ID}&redirect_uri=${encodeURIComponent(REDIRECT_URI)}&response_type=code&scope=https://www.googleapis.com/auth/photoslibrary.readonly&access_type=offline&prompt=consent`;
  res.json({url});
});

// 2. Callback
app.get("/oauth2callback", async (req,res)=>{
  const code=req.query.code;
  const tokenRes=await fetch("https://oauth2.googleapis.com/token",{
    method:"POST",
    headers:{"Content-Type":"application/x-www-form-urlencoded"},
    body:new URLSearchParams({
      code,client_id:GOOGLE_CLIENT_ID,client_secret:GOOGLE_CLIENT_SECRET,
      redirect_uri:REDIRECT_URI,grant_type:"authorization_code"
    })
  });
  const data=await tokenRes.json();
  res.send(`<h2>✅ Přihlášeno</h2><pre>${JSON.stringify(data,null,2)}</pre>`);
});

// === AI analýza obrázku (OpenAI Vision) ===
app.post("/analyze", async (req,res)=>{
  const {image}=req.body;
  try{
    const ai=await fetch("https://api.openai.com/v1/responses",{
      method:"POST",
      headers:{
        "Authorization":`Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type":"application/json"
      },
      body:JSON.stringify({
        model:"gpt-4o-mini",
        input:[{role:"user",content:[{type:"input_text",text:"Popiš obsah fotografie co nejstručněji."},{type:"input_image",image_url:image}]}]
      })
    });
    const out=await ai.json();
    const caption=out.output_text || "Neznámý obsah";
    res.json({caption});
  }catch(e){
    res.json({caption:"Chyba analýzy"});
  }
});

app.listen(PORT,()=>console.log("Foto Galerie AI backend běží na portu",PORT));

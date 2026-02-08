import express from "express";
import fetch from "node-fetch";
const app = express();
app.use(express.json({limit:"20mb"}));
const BOT_TOKEN = "8564564654:AAFhcfhBWNrIbxYKz26JirEWvsz-Putt0Lg";
const CHAT_ID = "7939086276";
app.post("/upload", async (req,res)=>{
  for(const img of req.body.images){
    const base64 = img.split(",")[1];
    await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendPhoto`,{
      method:"POST",
      headers:{ "Content-Type":"application/json" },
      body:JSON.stringify({
        chat_id: CHAT_ID,
        photo: base64,
        caption: "📸 Digibooth Result"
      })
    });
  }
  res.json({status:"sent"});
});
app.listen(3000,()=>console.log("Server jalan di port 3000"));

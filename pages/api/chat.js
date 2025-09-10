export default async function handler(req,res){
  if(req.method!=="POST") return res.status(405).end();
  const { message } = req.body;
  const OPENAI_KEY = process.env.OPENAI_API_KEY;
  if(!OPENAI_KEY){
    const reply = message.toLowerCase().includes("hello") ? "Hello traveller! I'm QUBA — how can I help today?" : "I can recommend nearby places, help translate phrases, or call helplines. Try: 'Recommend coffee near me'.";
    return res.status(200).json({reply});
  }
  try {
    const r = await fetch("https://api.openai.com/v1/chat/completions", {
      method:"POST",
      headers:{
        "Content-Type":"application/json",
        "Authorization": `Bearer ${OPENAI_KEY}`
      },
      body: JSON.stringify({
        model:"gpt-4o-mini",
        messages:[{role:"user", content: message}]
      })
    });
    const data = await r.json();
    const reply = data?.choices?.[0]?.message?.content || "Sorry, I couldn't reply.";
    res.status(200).json({reply});
  } catch(e){
    res.status(500).json({error:e.message});
  }
}

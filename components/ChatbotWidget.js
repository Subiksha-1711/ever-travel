import { useState } from "react";
export default function ChatbotWidget(){
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [chat, setChat] = useState([]);

  async function send(){
    if(!q) return;
    setChat(prev => [...prev, {role:"user", text:q}]);
    setQ("");
    const res = await fetch("/api/chat", {
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body: JSON.stringify({message:q})
    });
    const data = await res.json();
    setChat(prev => [...prev, {role:"bot", text:data.reply}]);
  }

  return (
    <div className="fixed right-4 bottom-20">
      <div className="flex flex-col items-end">
        <button onClick={()=>setOpen(s=>!s)} className="bg-quba text-white rounded-full w-14 h-14 shadow-lg">Q</button>
        {open && (
          <div className="mt-2 w-80 bg-white rounded-lg shadow-lg p-3">
            <div className="h-40 overflow-auto text-sm space-y-2">
              {chat.map((c,i)=> <div key={i} className={c.role==="user"?"text-right":"text-left"}><div className="inline-block p-2 rounded-md bg-gray-100">{c.text}</div></div>)}
            </div>
            <div className="mt-2 flex gap-2">
              <input value={q} onChange={(e)=>setQ(e.target.value)} className="flex-1 border rounded px-2 py-1" placeholder="Ask QUBA..." />
              <button onClick={send} className="bg-quba text-white px-3 rounded">Send</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

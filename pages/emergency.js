export default function Emergency(){
  async function callHelpline(type){
    const res = await fetch("/api/emergency", {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({type})});
    const data = await res.json();
    alert(`Call: ${data.number} (${data.label})`);
  }

  return (
    <div>
      <h2 className="text-xl font-bold">Emergency</h2>
      <p className="text-gray-500 mb-4">One-tap helplines</p>

      <div className="space-y-2">
        <button onClick={()=>callHelpline("medical")} className="w-full p-3 rounded bg-red-500 text-white">Medical Help</button>
        <button onClick={()=>callHelpline("police")} className="w-full p-3 rounded bg-blue-600 text-white">Theft / Police</button>
        <button onClick={()=>callHelpline("safety")} className="w-full p-3 rounded bg-yellow-500 text-white">Safety Hotline</button>
      </div>
    </div>
  );
}

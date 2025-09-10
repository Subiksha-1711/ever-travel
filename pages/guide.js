import { useState } from "react";
import useSWR from "swr";
const fetcher = (url)=>fetch(url).then(r=>r.json());

export default function Guide(){
  const {data:guides} = useSWR("/api/guides", fetcher);
  const [filters, setFilters] = useState({minRating:4, maxCost:1000, lang:""});

  const filtered = (guides || []).filter(g => g.rating >= filters.minRating && g.cost <= filters.maxCost && (filters.lang ? g.languages.includes(filters.lang) : true));

  return (
    <div>
      <h2 className="text-xl font-bold mb-3">Find Guides</h2>

      <div className="flex gap-2 mb-4">
        <input type="number" value={filters.minRating} onChange={e=>setFilters(f=>({...f, minRating: Number(e.target.value)}))} className="border rounded px-2" placeholder="Min rating" />
        <input type="number" value={filters.maxCost} onChange={e=>setFilters(f=>({...f, maxCost: Number(e.target.value)}))} className="border rounded px-2" placeholder="Max cost" />
        <input placeholder="Language" value={filters.lang} onChange={(e)=>setFilters(f=>({...f, lang:e.target.value}))} className="border rounded px-2" />
      </div>

      <div className="space-y-3">
        {filtered.map(g => (
          <div key={g.id} className="border rounded p-3">
            <div className="flex justify-between">
              <div>
                <div className="font-semibold">{g.name}</div>
                <div className="text-sm text-gray-500">{g.languages.join(", ")} • {g.experience} yrs</div>
              </div>
              <div className="text-right">
                <div>₹{g.cost}</div>
                <div className="text-sm text-gray-400">{g.rating}★</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

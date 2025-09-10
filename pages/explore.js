import useSWR from "swr";
import SpotCard from "../components/SpotCard";
const fetcher = (url)=>fetch(url).then(r=>r.json());

export default function Explore(){
  const {data:spots} = useSWR("/api/spots", fetcher);

  return (
    <div>
      <h2 className="text-xl font-bold mb-3">Explore</h2>
      <div className="h-48 bg-gray-100 rounded mb-4 flex items-center justify-center">Map placeholder (add Google Maps using NEXT_PUBLIC_GOOGLE_MAPS_API_KEY)</div>

      <div className="space-y-3">
        {(spots || []).map(s => <SpotCard key={s.id} spot={s} />)}
      </div>
    </div>
  );
}

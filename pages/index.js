import useSWR from "swr";
import SpotCard from "../components/SpotCard";
const fetcher = (url)=>fetch(url).then(r=>r.json());

export default function Home(){
  const {data:spots} = useSWR("/api/spots", fetcher, {refreshInterval: 10000});
  return (
    <div>
      <section className="mb-4">
        <h2 className="text-2xl font-bold">Welcome back!</h2>
        <p className="text-gray-500">Personalized suggestions for you</p>
      </section>

      <section>
        <h3 className="font-semibold mb-2">Nearby Spots</h3>
        <div className="space-y-3">
          {(spots || []).map(s => <SpotCard key={s.id} spot={s} />)}
        </div>
      </section>
    </div>
  );
}

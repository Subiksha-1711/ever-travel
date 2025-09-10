export default function SpotCard({spot}){
  const crowdColor = spot.crowd_level === "low" ? "bg-green-200 text-green-800" : spot.crowd_level==="medium" ? "bg-yellow-200 text-yellow-800" : "bg-red-200 text-red-800";
  return (
    <div className="border rounded p-3 flex justify-between items-center">
      <div>
        <h3 className="font-semibold">{spot.name}</h3>
        <div className="text-sm text-gray-500">{spot.location}</div>
        <div className={`inline-block mt-2 text-xs px-2 py-1 rounded ${crowdColor}`}>{spot.crowd_level}</div>
      </div>
      <div className="text-right">
        <div className="text-orange-500">₹{spot.price || 0}</div>
        <div className="text-sm text-gray-400">{spot.rating} ★</div>
      </div>
    </div>
  );
}

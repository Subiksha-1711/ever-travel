export default function Profile(){
  return (
    <div>
      <h2 className="text-xl font-bold">Profile</h2>
      <p className="text-gray-500">User details & saved trips</p>
      <div className="mt-4 border rounded p-3">
        <div className="font-semibold">Yogitha</div>
        <div className="text-sm text-gray-500">Traveller • Joined 2025</div>
        <div className="mt-3">
          <button className="px-3 py-1 bg-quba text-white rounded">Edit</button>
        </div>
      </div>
    </div>
  );
}
